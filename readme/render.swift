// Renders a web page (or one element of it) to a PNG with WebKit, for the README images.
// usage: swift readme/render.swift <url> <out.png> <width> <height> [selector] [js] [waitSeconds]
//   selector  crop to this element's box (default: the whole viewport)
//   js        runs after the page loads, before waiting (e.g. to start the demo)
// The page background is left transparent, so rounded corners stay rounded on GitHub.
import AppKit
import WebKit

let a = CommandLine.arguments
guard a.count >= 5, let url = URL(string: a[1]), let w = Double(a[3]), let h = Double(a[4]) else {
    print("usage: render.swift <url> <out.png> <width> <height> [selector] [js] [waitSeconds]"); exit(2)
}
let out = a[2], selector = a.count > 5 && !a[5].isEmpty ? a[5] : nil
let js = a.count > 6 ? a[6] : "", wait = a.count > 7 ? Double(a[7]) ?? 1.5 : 1.5

@MainActor final class Shot: NSObject, WKNavigationDelegate {
    let web: WKWebView
    let window: NSWindow
    init(_ size: NSSize) {
        // an off-screen window gets no animation frames, so drive them from a timer and skip the fade-in
        let cfg = WKWebViewConfiguration()
        cfg.userContentController.addUserScript(WKUserScript(source: """
            window.requestAnimationFrame = cb => setTimeout(() => cb(performance.now()), 16);
            document.addEventListener('DOMContentLoaded', () => {
              const s = document.createElement('style');
              s.textContent = 'body{animation:none!important}';
              document.head.appendChild(s);
            });
            """, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        web = WKWebView(frame: NSRect(origin: .zero, size: size), configuration: cfg)
        web.setValue(false, forKey: "drawsBackground")
        // on screen (so WebKit keeps animating and painting) but practically invisible and click-through
        window = NSWindow(contentRect: NSRect(origin: NSPoint(x: 0, y: 0), size: size),
                          styleMask: .borderless, backing: .buffered, defer: false)
        window.isOpaque = false
        window.backgroundColor = .clear
        window.alphaValue = 0.004
        window.ignoresMouseEvents = true
        window.level = .floating
        window.contentView = web
        window.orderFrontRegardless()
        super.init()
        web.navigationDelegate = self
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        Task { @MainActor in
            if !js.isEmpty {
                do { let r = try await web.evaluateJavaScript(js); print("js →", r ?? "nil") } catch { print("js error:", error) }
            }
            try? await Task.sleep(for: .seconds(wait))
            _ = try? await web.evaluateJavaScript("document.fonts.ready.then(()=>1)")
            let config = WKSnapshotConfiguration()
            if let selector {
                let q = "(()=>{const r=document.querySelector(\(String(reflecting: selector))).getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()"
                if let r = try? await web.evaluateJavaScript(q) as? [Double] {
                    config.rect = CGRect(x: r[0], y: r[1], width: r[2], height: r[3])
                }
            }
            config.afterScreenUpdates = true
            web.takeSnapshot(with: config) { img, err in
                guard let img, let tiff = img.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
                      let png = rep.representation(using: .png, properties: [:]) else {
                    print("snapshot failed: \(err?.localizedDescription ?? "?")"); exit(1)
                }
                try! png.write(to: URL(fileURLWithPath: out))
                print("wrote \(out) \(rep.pixelsWide)×\(rep.pixelsHigh)")
                exit(0)
            }
        }
    }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let shot = MainActor.assumeIsolated { Shot(NSSize(width: w, height: h)) }
MainActor.assumeIsolated { _ = shot.web.load(URLRequest(url: url)) }
DispatchQueue.main.asyncAfter(deadline: .now() + 60) { print("timed out"); exit(1) }
app.run()
