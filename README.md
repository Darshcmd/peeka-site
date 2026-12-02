<a href="https://darshcmd.github.io/peeka-site">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="readme/header-night.webp">
    <source media="(prefers-color-scheme: light)" srcset="readme/header-day.webp">
    <img alt="peeka: your words, right under the camera. a teleprompter for your macbook's notch, free for macOS." src="readme/header-night.webp" width="100%">
  </picture>
</a>

<p align="center">
  <a href="https://github.com/Darshcmd/peeka-site/releases/latest/download/Peeka.dmg"><b>download for mac</b></a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://darshcmd.github.io/peeka-site">website</a>
  &nbsp;&nbsp;&nbsp;
  <a href="#install">install guide</a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://buymeacoffee.com/darshsoni">buy me a coffee</a>
</p>

<p align="center"><sub>free &nbsp;/&nbsp; macOS 14 or later &nbsp;/&nbsp; apple silicon and intel &nbsp;/&nbsp; windows and linux coming soon</sub></p>

<br>

Peeka sits in your MacBook's notch and quietly holds your words: scripts, interview replies, the thing you forgot to say. Hover to peek. It stays right next to the camera, so you can read while you look at the person you're talking to. Nobody on the call can see it.

<br>

## the answer, as they ask.

<img alt="Interview mode: the notch shows the interviewer's question and your reply, scrolling at your pace above a Google Meet call" src="readme/demo-interview.webp" width="100%">

Pick Google Meet, Zoom, Teams, Webex, Slack or FaceTime, or paste your invite link. Peeka opens the call and stays on top of it.

- **It listens to the other side.** Each question the interviewer asks turns into text.
- **It writes your reply.** The reply is in your own words, from your background.
- **It scrolls as you talk.** The reply lands under the camera and moves at your speaking pace. When you finish, Peeka waits for the next question.
- **Your pace is yours.** The speed follows you on its own. Grab the slider whenever you want to take over.

<br>

## made for the moment you speak.

<table>
  <tr>
    <td width="50%" valign="top">
      <img alt="Prompter: your script scrolling in the notch" src="readme/demo-prompter.webp" width="100%">
      <h3>for talks and videos.</h3>
      Paste your script and press play. It scrolls steadily, or follows your words as you say them.
    </td>
    <td width="50%" valign="top">
      <img alt="Meetings: notes appearing in the notch after saying peeka, take notes" src="readme/demo-meeting.webp" width="100%">
      <h3>for meetings.</h3>
      Say <i>“peeka, take notes”</i>, <i>“captions”</i>, <i>“translate to spanish”</i> or <i>“recap”</i>, and the answer lands in the notch.
    </td>
  </tr>
</table>

There's also **practice**: a mock interviewer that asks you questions and gives you notes on your answers.

<br>

## little things it gets right.

- **Hidden from screen share.** Peeka's windows are marked private, so Zoom, Meet, Teams and most recorders leave them out.
- **Your voice stays on your Mac.** Speech is turned into text on-device by default.
- **Bring your own model.** Use Gemini, Claude, OpenAI or any OpenAI-compatible endpoint, including models running on your own Mac. Keys live in the macOS Keychain.
- **Lives in your menu bar and notch.** On Macs without a notch it shows a small pill at the top of the screen.
- **A butterfly shows you around.** The first time you open Peeka, a short tour flies from one control to the next.

<br>

## install

Peeka installs like any Mac app. It takes about a minute, and you only do step 3 once.

1. **Download [`Peeka.dmg`](https://github.com/Darshcmd/peeka-site/releases/latest/download/Peeka.dmg).**
2. **Drag it into Applications.** Open the file you downloaded. A window shows Peeka and your Applications folder; drag one onto the other, then eject the disk.
3. **Open it the first time.** Open Peeka from Applications. Peeka isn't notarized by Apple yet, so macOS may say it can't check the app. Go to **System Settings › Privacy & Security**, scroll down and click **Open Anyway**.
4. **Say yes, then hover the notch.** Allow the microphone and speech recognition when asked. Interview mode also asks to hear your call's audio.

<br>

## questions people ask.

<details>
<summary><b>Can people on the call see it?</b></summary>
<br>
No. Peeka's windows are marked private, so Zoom, Meet, Teams and most recorders leave them out of what they share. Try it once with a friend before something important.
</details>

<details>
<summary><b>What does interview mode send to the AI?</b></summary>
<br>
Only text: the question it heard and your background. It goes to the model you chose, with your own API key. Audio never leaves your Mac.
</details>

<details>
<summary><b>Is it free?</b></summary>
<br>
Yes, while it's in beta. If it helps you, <a href="https://buymeacoffee.com/darshsoni">a coffee</a> keeps it going.
</details>

<details>
<summary><b>Which Macs does it work on?</b></summary>
<br>
macOS 14 or later, on Apple silicon and Intel. It's shaped for notched MacBooks and shows a small pill at the top of other screens. Windows and Linux versions are coming soon.
</details>

<details>
<summary><b>macOS says it can't check the app.</b></summary>
<br>
Peeka isn't notarized by Apple yet, so the first time you open it macOS asks you to confirm. Go to System Settings › Privacy & Security, scroll down and click Open Anyway. You only do this once.
</details>

<br>

## little by little.

| | |
|---|---|
| 24.xi.2026 | a prompter that lives in the notch. |
| 26.xi.2026 | a new name, and a pair of eyes. |
| 27.xi.2026 | “peeka, take notes.” |
| 29.xi.2026 | interview mode and practice rounds. |
| 30.xi.2026 | a butterfly shows you around. |
| 2.xii.2026 | peeka 1.1, free to download. |
| 3.xii.2026 | peeka 1.2: live interview replies and a proper installer. |

See every release in the [changelog](https://github.com/Darshcmd/peeka-site/releases).

<br>

## credits and license

The website's code is under the [MIT license](LICENSE). The paintings are public domain woodblock prints by Kawase Hasui and Hiroshi Yoshida. The flying butterflies, tapes and papers are from [hibi](https://github.com/schmayterling/hibi) by schmayterling, used under the MIT license. Everything is listed in [CREDITS.md](CREDITS.md).

The README images are made from the website itself; [`readme/`](readme) has the page and the script that render them. Found a security problem? See [SECURITY.md](SECURITY.md).

<br>

<p align="center">
  <img src="assets/icon.png" width="64" alt="">
  <br>
  <sub>made slowly by darsh. if peeka helps you look up, <a href="https://buymeacoffee.com/darshsoni">buy me a coffee</a>.</sub>
</p>
