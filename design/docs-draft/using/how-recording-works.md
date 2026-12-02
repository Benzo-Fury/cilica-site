---
title: How recording works
description: Plain answers about what Cilica records, where the audio is kept, what leaves your computer and what other people on the call see.
---

Cilica records meetings from your own computer, without joining the call. This page answers the questions people ask before they press record.

:::qa
### Is there a bot?

No. Nothing joins your meeting. Cilica runs on your computer and listens to two things there: your microphone, and the sound your computer plays. It works the same way whichever meeting app you use, because it never talks to the meeting app at all.

### What audio is captured?

Two sources, recorded side by side:

- **Your microphone.** This is your side of the conversation, and anyone in the room with you. You choose which microphone under **Settings › Recording › Input**. **System default** follows whatever your system is using.
- **System audio.** This is what your computer plays through its default output, which during a call is the other people. Cilica leaves its own sounds out.

Cilica removes the echo of the call from your microphone, so that words played through your speakers are not transcribed twice.

Only audio is captured. Cilica does not record your screen or video.

If Cilica is not allowed to capture system audio, it records your microphone only and tells you so in a notification titled **Recording your microphone only**. The other people will be missing from that transcript.

### When does Cilica record?

Only when you start a recording, or when you have told it to start by itself.

By default Cilica notices when a meeting app is using the microphone and asks whether to record. It records nothing until you click **Record**. You can switch **When a meeting starts** to **Start recording** if you want it to begin on its own, or turn **Listen for meetings** off altogether. Both are in **Settings › Recording**.

Noticing a meeting means checking which apps are using the microphone. It does not listen to or record anything.

### Which apps are detected?

Out of the box: Zoom, Microsoft Teams, Google Meet, Slack, WhatsApp, FaceTime, Webex, Discord and Around.

Desktop apps are recognised by the app itself. Meetings in a browser, such as Google Meet or Teams on the web, are recognised from the window title. That works on macOS only, in Chrome, Safari, Edge, Arc, Firefox, Brave, Vivaldi and Opera, and only if you allow the optional **Accessibility** permission.

Detection is a convenience. You can record any call, in any app, by starting the recording yourself. See [Record a meeting](/docs/using/record-a-meeting/).

### Where is the audio stored?

On your computer, in a `recordings` folder inside Cilica's data folder. On macOS that is:

```text
~/Library/Application Support/app.cilica.desktop/recordings
```

**Settings › General › About › Your data** shows the path on your computer. The audio is kept as a compressed Ogg Opus file, one per note. The transcript, speakers and summary are stored in Cilica's database with your notes.

### How long is the audio kept?

For 30 days by default. Change this under **Settings › Recording › Keep recordings for**: 7 days, 30 days, 90 days or Always.

Only the audio file is removed. The transcript and the notes are kept. Old audio is cleared when Cilica starts, so a change to the setting takes effect the next time you open the app. Deleting a note for good deletes its recording.

### What leaves my computer?

By default, nothing from a meeting. Audio is transcribed on your computer and stays there.

That changes only through choices you make:

| If you choose | What is sent, and where |
| --- | --- |
| A cloud transcription service with your own key | Meeting audio goes to that service to be turned into text. Cilica asks you to confirm before the first time. |
| Cloud transcription through your server | Meeting audio goes through your server to the transcription service it uses. The server can hear the audio as it passes, and passes it on without keeping it. |
| A model provider for summaries | The transcript text and your jottings go to the model that writes the summary. With a local Ollama model, they stay on your computer. |
| **Back up recordings**, when signed in | Audio files are sent to your server, encrypted on your computer first, so your other devices have them. This is off by default. |
| Sync, when signed in | Transcripts sync with your notes, encrypted on your computer before they reach the server. |

Audio is never sent to a model provider. A recording that is finished after a crash or a quit is transcribed on your computer only, never by a cloud service.

See [Transcription](/docs/using/transcription/) for the engines and [Privacy](/docs/using/privacy/) for the full picture.

### What do the other people see?

Nothing from Cilica. It adds no participant to the call, and posts nothing in the meeting chat. Your meeting app has no connection to Cilica.

That is exactly why telling people is up to you.

### Do I need to tell people I am recording?

In many places, yes. Recording other people may need their consent, depending on where you live and where they live. The rules differ between countries and regions, and Cilica cannot tell you which apply to your call.

The practical habit: at the start of the call, say that you are taking notes with Cilica and that it records and transcribes the meeting. If someone objects, do not record.

Cilica reminds you of this once. Before your first recording it shows a notice titled **Before you record**, with **Start recording** and **Not now**. If the recording was started from the menu bar, the shortcut or detection, the notice is titled **Cilica is recording** and offers **Stop recording** or **Keep recording**.

To see the reminder again before your next recording, go to **Settings › Recording › Recording notice** and click **Show again**.

Voiceprints are a separate matter. If you let Cilica recognise saved voices, some places require a person's consent before you keep a voiceprint of them. See [Speakers and people](/docs/using/speakers-and-people/).

### Which permissions does Cilica ask for?

Three at most, all shown under **Settings › Recording › Permissions**:

| Permission | What it is for | Needed |
| --- | --- | --- |
| **Microphone** | Hearing you | Yes |
| **System audio** | Hearing the other people on the call | Yes, on macOS |
| **Accessibility** | Reading meeting window titles, to notice browser meetings | Optional, macOS only |

Cilica does not ask for screen recording or notification permissions. On macOS, the system audio permission may only show as confirmed once you have recorded.

### Can I record into a note I already have?

Yes. Open the note, switch to **Transcript** and click **Record into this note**. The new transcript continues after any earlier one, the audio is added to the note's earlier audio, and what you had written in the note is woven into the summary.

### What if Cilica quits or my computer crashes during a meeting?

The audio captured so far is kept. The next time you open Cilica it finishes the interrupted recording, with a notification that links to the note.

### How does it differ between platforms?

Cilica records on macOS 14.4 or later, Windows and Linux. Each one captures audio and detects meetings a little differently:

| | macOS | Windows | Linux |
| --- | --- | --- | --- |
| System audio | Captured from the system, leaving out Cilica's own sounds. Needs macOS 14.4 or later and the system audio permission. | Captured from the default output device. No permission needed. | Captured from the default output. No permission needed. |
| Microphone permission | Asked for by macOS | The Windows microphone privacy setting must allow desktop apps | None needed |
| Detecting desktop meeting apps | Yes | Yes, on the default microphone only | Yes |
| Detecting browser meetings | Yes, with the Accessibility permission | No | No |
| Status outside the app | Menu bar icon and timer, Dock badge | Tray icon, red dot and buttons on the taskbar | Tray icon |
| Shortcut | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> |

The web editor cannot record.
:::

## Related

- [Record a meeting](/docs/using/record-a-meeting/)
- [Transcription](/docs/using/transcription/)
- [Speakers and people](/docs/using/speakers-and-people/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: The consent notice's small print says "Audio stays on this Mac…" on every platform (hardcoded). Not quoted. -->
<!-- CHECK: The spec mentions an optional "post a recording notice to chat" reminder. No such setting exists in code, so the page says Cilica posts nothing in the meeting chat. -->
<!-- CHECK: "Cilica does not record your screen or video" is inferred from the capture code (microphone and system audio only) and the absence of a screen recording permission. Confirm. -->
<!-- CHECK: "Noticing a meeting … does not listen to or record anything": detection checks which processes hold the microphone (and window titles for browsers). Confirm the wording. -->
<!-- CHECK: "The server can hear the audio as it passes" for Cilica Cloud transcription follows the style guide; the app's own dialog says "The server passes it on without keeping it". Confirm against the server docs. -->
<!-- CHECK: "Transcripts sync with your notes, encrypted" and "Back up recordings … encrypted on your computer first" follow docs/spec.md; not re-verified in code. -->
<!-- CHECK: Linux data folder and Linux system audio (PipeWire monitor) are marked unverified in source. Windows detection and audio are "not run on Windows yet". -->
<!-- CHECK: Skype (macOS) and Whereby can be identified but are not on the default list; left out because adding apps cannot be documented reliably. -->
<!-- CHECK: The "Recording your microphone only" notification names the macOS settings path on every platform. -->
