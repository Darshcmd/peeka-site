// Renders film.html frame by frame: calls seek(i/fps) and snapshots each frame to a PNG.
// usage: swift film/render.swift <url> <outDir> [fps] [seconds]
// then: ffmpeg -framerate 30 -i outDir/%05d.png ...
import AppKit
import WebKit

let a = CommandLine.arguments
guard a.count >= 3, let url = URL(string: a[1]) else { print("usage: render.swift <url> <outDir> [fps] [seconds]"); exit(2) }
let outDir = a[2], fps = a.count > 3 ? Double(a[3]) ?? 30 : 30
let W = 1280.0, H = 720.0

@MainActor final class Film: NSObject, WKNavigationDelegate {
    let web: WKWebView, window: NSWindow
    override init() {
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: W, height: H))
        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: W, height: H), styleMask: .borderless, backing: .buffered, defer: false)
        window.alphaValue = 0.004; window.ignoresMouseEvents = true; window.level = .floating
        window.contentView = web; window.orderFrontRegardless()
        super.init(); web.navigationDelegate = self
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        Task { @MainActor in
            _ = try? await web.evaluateJavaScript("document.fonts.ready.then(()=>1)")
            try? await Task.sleep(for: .seconds(1.5))
            let dur = a.count > 4 ? Double(a[4])! : ((try? await web.evaluateJavaScript("DUR")) as? Double ?? 34)
            let n = Int(dur * fps)
            let cfg = WKSnapshotConfiguration(); cfg.afterScreenUpdates = true; cfg.snapshotWidth = NSNumber(value: W)
            for i in 0..<n {
                _ = try? await web.evaluateJavaScript("seek(\(Double(i) / fps));1")
                guard let img = try? await web.takeSnapshot(configuration: cfg),
                      let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print("snapshot failed at \(i)"); exit(1) }
                let rep = NSBitmapImageRep(cgImage: cg)
                try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: String(format: "%@/%05d.png", outDir, i)))
                if i % 60 == 0 { print("frame \(i)/\(n)") }
            }
            print("done \(n) frames"); exit(0)
        }
    }
}
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let film = MainActor.assumeIsolated { Film() }
MainActor.assumeIsolated { _ = film.web.load(URLRequest(url: url)) }
app.run()
