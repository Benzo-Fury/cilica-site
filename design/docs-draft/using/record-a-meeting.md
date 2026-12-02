---
title: Record a meeting
description: Start and stop a recording, let Cilica notice meetings for you, jot notes during the call and get a written summary afterwards.
---

Cilica records your microphone and the call audio on your computer, shows the transcript as people speak, and writes the meeting up as a note when you stop. No bot joins the call.

Recording is part of the desktop app, on macOS 14.4 or later, Windows and Linux.

## Before your first recording

- **A speech model.** Cilica transcribes on your computer by default and needs a speech model downloaded. If it is missing, the recording does not start and a **Download model** button takes you to **Settings › Transcription**.
- **Permissions.** Cilica asks for the microphone the first time you record. On macOS it also needs permission to hear system audio, which is how it hears the other people. Check both under **Settings › Recording › Permissions**.
- **A model for summaries.** Without one, you still get the recording and transcript, but no written summary. See [Models and keys](/docs/using/models-and-keys/).

The first time you record, Cilica shows a short reminder that recording other people may need their consent. See [How recording works](/docs/using/how-recording-works/).

## Start a recording

Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> on Windows and Linux.

You can also:

- Choose **Start or stop recording** in the command palette.
- Click Cilica's icon in the menu bar or system tray and choose **Start recording**.
- Click **Record** on the notification Cilica shows when it notices a meeting.
- Open an existing note, switch to its **Transcript** panel and click **Record into this note**.

Cilica creates a meeting note named after the app and the time, such as "Zoom meeting · 14:05", and opens it on the **Transcript** panel. Recording into an existing note adds to that note: the new transcript continues after the old one.

:::transcript
Person 1: Shall we start with the launch date?
Person 2: The import fix has to ship first.
Person 1: Then Thursday for the fix, and we launch the week after.
Person 2: Agreed. I will tell Sam.
:::

Two soft tones confirm that recording has started and stopped. You can turn them off under **Settings › Sounds**.

### The shortcut works in the background

**Start or stop recording** is the one shortcut that works while Cilica is behind other windows, so you can start from inside your meeting app. If another app already uses those keys, Cilica tells you, and you can pick different keys under **Settings › Keybinds**.

## Let Cilica notice meetings

With **Listen for meetings** on (it is on by default), Cilica notices when a meeting app has been using the microphone for about 5 seconds. What happens next depends on **When a meeting starts** in **Settings › Recording**:

| Choice | What happens |
| --- | --- |
| **Ask first** (default) | A notification reads "{App} meeting detected", with a **Record** button. Nothing is recorded unless you click it. |
| **Start recording** | Recording starts by itself, and a notification with a **Stop** button tells you so. |

The apps that count are listed under **Meeting apps** on the same page: Zoom, Microsoft Teams, Google Meet, Slack, WhatsApp, FaceTime, Webex, Discord and Around. Remove any you do not want to trigger the prompt.

Meetings in a browser, such as Google Meet, are noticed on macOS only, and only if you allow the optional **Accessibility** permission. Cilica uses it to read window titles.

To stop listening, turn off **Listen for meetings**, or untick **Listening for meetings** in the menu bar or tray menu. You can still record by hand.

## Where recording status shows

There is no floating recording window. Status appears in these places:

| Place | What you see |
| --- | --- |
| The note's title band | A control beside the **Notes** / **Transcript** switch with the elapsed time, a pause button and a stop button |
| The sidebar | A microphone icon on the note being recorded |
| Menu bar or tray | The icon changes while recording. On macOS the elapsed time shows beside it. The menu has **Pause**, **Stop and write notes** and **Open note**. |
| macOS Dock | The elapsed time as a badge, or **Paused** |
| Windows taskbar | A red dot on Cilica's button, with pause, stop and open buttons on its thumbnail |

The control in the note reads **Starting…**, then the time, **Paused · 12:04** while paused, **Stops in 8s** during the countdown, and **Writing notes…** after you stop.

### Pause and resume

Click the pause button in the note's control, or choose **Pause** in the menu bar or tray menu. Nothing is captured or transcribed while paused, and the timer leaves the pause out. Resume from the same place.

## Jot notes during the call

Your own notes shape the summary, because they show what you cared about.

1. Press <kbd>Cmd</kbd>+<kbd>E</kbd>, or <kbd>Ctrl</kbd>+<kbd>E</kbd> on Windows and Linux, to switch from **Transcript** to **Notes**.
2. Type as you would in any note. Fragments are fine.
3. Press the same keys to return to the transcript.

Recording carries on while you type. When the summary is written, your jottings are kept word for word under a **Your notes** heading. See [Meeting summaries](/docs/using/summaries/).

## Stop the recording

Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>) again, click the stop button in the note, or choose **Stop and write notes** from the menu bar or tray.

If the meeting app still looks like it is in a call, the stop button in the note asks **Stop recording?** first, so that you do not cut the meeting short by accident. Choose **Stop recording** or **Keep recording**.

### The countdown when a meeting ends

When Cilica notices that the meeting app has let go of the microphone, it waits about 15 seconds in case the call comes back, then shows "{App} meeting ended" with a 10-second countdown. The control in the note reads **Stops in 10s** and counts down.

- Do nothing, and the recording stops when the countdown ends.
- Click **Keep recording** to carry on until you stop it yourself.

If the call comes back, or another meeting app starts using the microphone, the countdown is cancelled.

## What happens when you stop

The control reads **Writing notes…** while Cilica finishes the meeting:

1. The transcript catches up with the last words.
2. If you transcribe on your computer, the whole recording is transcribed again more carefully.
3. The audio is saved in a compact format.
4. Speakers are tidied, and voices Cilica knows are named.
5. The summary is written. The view moves to **Notes** and the text appears as it is written.

A chime tells you when the notes are ready. You can leave the note, or use the rest of the app, while this happens. After a long meeting the careful second pass can take a few minutes.

If you quit while a meeting is being finished, Cilica asks first. A recording cut short by a quit or a crash is finished the next time you open Cilica.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| **Recording did not start**, with **Download model** | Download a speech model in **Settings › Transcription**, then start again. |
| **Cilica cannot hear the microphone** | Click **Open Settings** and allow Cilica to use the microphone. |
| **Recording your microphone only** | Cilica cannot hear the other people. On macOS, allow Cilica under System Settings › Privacy & Security › Screen & System Audio Recording, then start a new recording. |
| **Microphone disconnected** | Nothing. Cilica keeps recording the call audio and picks the microphone up again when it is back. |
| **Transcript saved**, with no summary | No model is set up. Click **Open settings** and add one. |

For more, see [Troubleshooting](/docs/using/troubleshooting/).

## Related

- [How recording works](/docs/using/how-recording-works/)
- [Transcription](/docs/using/transcription/)
- [Speakers and people](/docs/using/speakers-and-people/)
- [Meeting summaries](/docs/using/summaries/)

<!-- CHECK: Whether the "meeting detected" notification is seen while Cilica's window is hidden in the tray. Toasts are in-app only and no code brings the window forward or posts a system notification. -->
<!-- CHECK: The Meeting apps add field has the placeholder "Add an app, like Riverside", but only built-in app names can match (Skype and Whereby are recognised but not on the default list). The page only says to remove apps; adding is not documented. -->
<!-- CHECK: "A model for summaries… Transcript saved": after adding a model, how the summary for that meeting gets written is unclear (no re-summarise menu item exists). -->
<!-- CHECK: Menu bar or tray "the icon changes while recording": macOS glyph's sun grows; Windows and Linux show a red dot. Simplified. -->
<!-- CHECK: Windows and Linux recording and detection code is marked untested in source; page says so once at the top. -->
