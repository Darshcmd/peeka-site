<a href="https://usepeeka.pages.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="readme/header-night.webp">
    <source media="(prefers-color-scheme: light)" srcset="readme/header-day.webp">
    <img alt="peeka: your words, right under the camera. a teleprompter for your macbook's notch, free for macOS." src="readme/header-night.webp" width="100%">
  </picture>
</a>

<p align="center">
  <a href="https://usepeeka.pages.dev/download/Peeka.dmg"><b>download for mac</b></a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://usepeeka.pages.dev">website</a>
  &nbsp;&nbsp;&nbsp;
  <a href="#install">install guide</a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://dev.to/darshsoni/day-2-of-sharing-projects-ive-made-i-put-an-interview-guide-teleprompter-in-my-macbooks-notch-5009">the story</a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://buymeacoffee.com/darshsoni">buy me a coffee</a>
</p>

<p align="center"><sub>free &nbsp;/&nbsp; macOS 14 or later &nbsp;/&nbsp; apple silicon and intel &nbsp;/&nbsp; windows and linux coming soon</sub></p>

<br>

peeka is a teleprompter in your macbook's notch. hover over the notch to see your script or interview replies. it sits next to the camera and doesn't show up on screen share.

<br>

<a href="https://usepeeka.pages.dev"><img alt="a short film of peeka in an interview, a talk, a meeting and a practice round" src="readme/anim-film.webp" width="100%"></a>

<br>

## interview mode

<img alt="interview mode: the notch shows the interviewer's question and a reply that scrolls as you speak" src="readme/anim-interview.webp" width="100%">

pick Google Meet, Zoom, Teams, Webex, Slack or FaceTime, or paste your invite link. peeka opens the call and stays on top of it.

- **it listens to the other side.** each question turns into text.
- **it writes a reply.** in your own words, from your background.
- **it scrolls as you talk.** the reply sits under the camera and moves at your pace. when you finish, peeka waits for the next question.
- **your pace is yours.** the speed follows you on its own. grab the slider whenever you want to take over.
- **see where you are.** turn on word highlighting and peeka marks each word as you say it.

<img alt="a coast at dusk, read left to right as time. the waves are your voice, and lamps climb the ridge one per line of the reply. you talk and it scrolls, you pause and it waits, you talk faster and it speeds up, you take the slider and it holds the speed you set" src="readme/pace.png" width="100%">

<p align="center"><sub>the reply climbs as you speak and waits when you stop. take the slider and it keeps your speed until you tap auto. a drawing of the idea, not a measurement.</sub></p>

<br>

## other ways to use it

<table>
  <tr>
    <td width="50%" valign="top">
      <img alt="talks and videos: the script scrolls in the notch while you record" src="readme/anim-talk.webp" width="100%">
      <h3>for talks and videos.</h3>
      paste your script and press play. it scrolls steadily, matches your pace, or follows your words as you say them.
    </td>
    <td width="50%" valign="top">
      <img alt="meetings: notes appear in the notch after saying peeka, take notes" src="readme/anim-meet.webp" width="100%">
      <h3>for meetings.</h3>
      say <i>“peeka, take notes”</i>, <i>“captions”</i>, <i>“translate to spanish”</i> or <i>“recap”</i>, and the answer shows up in the notch.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img alt="practice: a question card and notes on pace and filler words" src="readme/anim-study.webp" width="100%">
      <h3>for practice.</h3>
      a mock interviewer asks and you answer out loud, or read a passage from the notch while it follows your voice. either way you get notes on your pace, filler words and structure.
    </td>
    <td width="50%" valign="top"></td>
  </tr>
</table>

<br>

## details

<img alt="two pictures of the same screen, a lake at dusk. on your mac, peeka hangs from the notch with your words in it. in what most screen shares send, the lake is there and peeka is not" src="readme/screen-share.png" width="100%">

<p align="center"><sub>most screen shares leave peeka out, not all. try it once with a friend first.</sub></p>

- **hidden from screen share.** peeka's windows are marked private, so Zoom, Meet, Teams and most recorders leave them out.
- **your voice stays on your mac.** speech is turned into text on-device by default.
- **bring your own model.** use Gemini, Claude, OpenAI or any OpenAI-compatible endpoint, including models running on your own mac. keys live in the macOS Keychain.
- **lives in your menu bar and notch.** on macs without a notch it shows a small pill at the top of the screen.
- **first-launch tour.** the first time you open peeka, a short tour points out each control.

<img alt="a coast at dusk. waves, the call's audio, stop at a sea wall. in the house behind it, your mac, speech becomes text. only paper slips cross the bridge to a tower, the ai model you choose. they carry the question and your background" src="readme/only-text.png" width="100%">

<p align="center"><sub>by default, speech becomes text on your mac. only text goes to your model: the question and your background.</sub></p>

<br>

## install

peeka installs like any mac app. it takes about a minute, and you only do step 3 once.

1. **download [`Peeka.dmg`](https://usepeeka.pages.dev/download/Peeka.dmg).**
2. **drag it into Applications.** open the file you downloaded. a window shows peeka and your Applications folder; drag one onto the other, then eject the disk.
3. **open it the first time.** open peeka from Applications. it isn't notarized by apple yet, so macOS may say it can't check the app. go to **System Settings › Privacy & Security**, scroll down and click **Open Anyway**.
4. **say yes, then hover the notch.** allow the microphone and speech recognition when asked. interview mode also asks to hear your call's audio.

<br>

## questions

<details>
<summary><b>can people on the call see it?</b></summary>
<br>
no. peeka's windows are marked private, so Zoom, Meet, Teams and most recorders leave them out of what they share. try it once with a friend before something important.
</details>

<details>
<summary><b>what does interview mode send to the ai?</b></summary>
<br>
only text: the question it heard and your background. it goes to the model you chose, with your own API key. audio never leaves your mac.
</details>

<details>
<summary><b>is it free?</b></summary>
<br>
yes. you can <a href="https://buymeacoffee.com/darshsoni">buy me a coffee</a> if you want to support it.
</details>

<details>
<summary><b>which macs does it work on?</b></summary>
<br>
macOS 14 or later, on apple silicon and intel. it's shaped for notched macbooks and shows a small pill at the top of other screens. windows and linux versions are coming soon.
</details>

<details>
<summary><b>macOS says it can't check the app.</b></summary>
<br>
peeka isn't notarized by apple yet, so the first time you open it macOS asks you to confirm. go to System Settings › Privacy & Security, scroll down and click Open Anyway. you only do this once.
</details>

<br>

how peeka got made, and what broke along the way: [read the post on dev.to](https://dev.to/darshsoni/day-2-of-sharing-projects-ive-made-i-put-an-interview-guide-teleprompter-in-my-macbooks-notch-5009).

every release is on the [releases page](https://github.com/Darshcmd/peeka-site/releases).

<br>

## credits and license

the website's code is under the [MIT license](LICENSE). the paintings are public domain woodblock prints by Kawase Hasui and Hiroshi Yoshida. the butterflies, tapes and papers are from [hibi](https://github.com/schmayterling/hibi) by schmayterling, used under the MIT license. everything is listed in [CREDITS.md](CREDITS.md).

the readme images and the site's videos are rendered from the website itself: [`film/`](film) has the animation page and the script that renders it frame by frame. found a security problem? see [SECURITY.md](SECURITY.md).

the illustrated figures are separate.

<br>

<p align="center">
  <img src="assets/icon.png" width="64" alt="">
  <br>
  <sub>made by darsh. <a href="https://buymeacoffee.com/darshsoni">buy me a coffee</a>.</sub>
</p>
