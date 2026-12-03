---
title: "Troubleshooting"
description: "Fixes for common problems with recording, transcription, the assistant, sync, unlocking, shared links and the web editor."
---

Find your symptom below. Each entry gives the likely cause and what to do. Messages in quotation marks are the ones Cilica shows.

## Recording

### The recording has only your voice

**What you see:** about five seconds after a recording starts, a toast reads "Recording your microphone only", and the transcript has none of the other people on the call.

**Cause:** on macOS, Cilica is not allowed to record system audio, so it cannot hear the call.

**Fix:**

1. Open System Settings › Privacy & Security › Screen & System Audio Recording.
2. Allow Cilica.
3. Stop the recording and start a new one. The change does not apply to a recording that is already running.

You can check the permission in Cilica's Settings › Recording, under **Permissions**. macOS may only confirm **System audio** once you record, so it can read "Not confirmed yet" until then. Click **Check** to ask again.

System audio needs macOS 14.4 or later.

### Cilica cannot hear the microphone

**What you see:** recording does not start, and a message says Cilica cannot hear the microphone or is not allowed to use it.

**Cause:** the microphone permission is off.

**Fix:**

- **macOS:** allow Cilica in System Settings › Privacy & Security › Microphone.
- **Windows:** click **Open Settings** in the message, or open Settings › Privacy & security › Microphone yourself. Turn on microphone access, and let desktop apps use the microphone.

Then record again.

### The transcript is empty

**What you see:** "No speech in this recording".

**Cause:** Cilica recorded but heard nobody speak. The wrong microphone may be chosen, or the call audio may not be reaching Cilica.

**Fix:** open Settings › Recording. Check **Input** is the microphone you speak into, and that **Microphone** and **System audio** are allowed.

### Recording did not start

| Message | Cause | Fix |
| --- | --- | --- |
| "Recording did not start", with a **Download model** button | No speech model is downloaded. | Click **Download model**, or choose one in Settings › Transcription. |
| "Cilica is already recording. Stop that recording first." | One recording is already running. | Stop it, then start again. |
| "That note is in Trash. Restore it, then record again." | You tried to record into a note in Trash. | Restore the note. |
| "Recording is not available in this build yet. Try again after the next update." | Your build cannot record on this system. | Update Cilica when a new version is out. |

### Recording stopped by itself

If a toast reads "Recording stopped", Cilica lost the audio. Check that your disk has space. What was recorded up to that point is kept.

If Cilica started the recording because it detected a meeting, it also stops when the meeting ends. It shows "Recording stops in 10 seconds." first, with a **Keep recording** button.

### The recording shortcut does nothing

**What you see:** a toast such as "⌘⇧R is already in use".

**Cause:** another app has claimed the same keys, so the system will not give them to Cilica.

**Fix:** choose different keys for **Start or stop recording** in Settings › Keybinds. See [Keyboard shortcuts](/docs/using/keyboard-shortcuts/).

## Meeting detection

### A meeting was not detected

Work through these in order.

1. **Is Cilica running?** Detection only works while Cilica is open. With **Listen for meetings** on, closing the window keeps Cilica running in the tray or menu bar. Quitting stops it.
2. **Is listening on?** Check **Listen for meetings** in Settings › Recording, or "Listening for meetings" in the tray menu.
3. **Is the app on the list?** Check **Meeting apps** in Settings › Recording. Cilica recognises Zoom, Microsoft Teams, Google Meet, Slack, WhatsApp, FaceTime, Webex, Discord, Around, Skype and Whereby. Skype and Whereby are not on the list by default. Typing the name of an app Cilica does not recognise has no effect.
4. **Has the call been going for five seconds?** Cilica waits until the app has held the microphone for 5 seconds.
5. **Is the meeting in a browser?** Meetings in a browser tab, such as Google Meet or Teams on the web, are spotted only on macOS, and only when Cilica has the optional Accessibility permission. Allow it in Settings › Recording under **Permissions**.

Cilica's message about a detected meeting appears inside Cilica's own window. If you miss it, start the recording yourself with <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> on Windows and Linux. That shortcut works from any app.

On Windows, Cilica watches the default microphone only.

## Transcription

### The live transcript is slow or missing words

**What you see:** text arrives late, or a toast reads "Transcription is struggling" with "Some of this meeting may be missing from the live transcript. The audio is still being recorded."

**Cause:** your computer cannot keep up with the speech model while you record.

**Fix:** any of these helps.

- Leave **Improve the transcript when the meeting ends** on in Settings › Transcription. Cilica transcribes the whole recording again after the meeting and catches words the live transcript missed. This needs the Large v3 Turbo model.
- Choose a smaller model. Small and Base need less from your computer and are less accurate. Cilica marks the model it recommends for your computer.
- If telling speakers apart is the extra load, set **Label speakers** to Off or to your cloud service.
- Switch **Transcribe on** to **Cloud service**. Audio then goes to the service you pick.

The audio is always recorded in full, whatever the live transcript manages.

### The live transcript is off or stopped

| Message | Cause | Fix |
| --- | --- | --- |
| "Live transcript is off" | The speech model could not load. The audio is still recorded. | Check a model is downloaded and in use in Settings › Transcription. |
| "Live transcript stopped" | A cloud service's key or the network failed. | Click **Open settings** and check the service's **Status** and key. **Run test** sends a short clip to check it. |

### A model did not download

**What you see:** a toast reads "{Model} did not download", with the reason, and the model's row in Settings › Transcription shows **Download** again.

Speech models are several hundred megabytes, so a slow or broken connection can stop them. Check your connection, then click **Download** on the model's row again. Cilica keeps the part that already arrived and carries on from there. Each finished file is checked before it is used.

Models download once and then work offline.

### Speakers are not labelled

A toast reading "Speakers not labelled" means the voice model could not start for that meeting, so speakers in it are not told apart. The words are still transcribed.

## Cilica, the assistant

### Cilica says a key or model is missing

| Message | Fix |
| --- | --- |
| "Choose a model for Cilica in Settings." | Open Settings › AI and set up a provider. |
| "Add your Anthropic API key to use Cilica." | Paste your key under **API key** in Settings › AI. |
| "Add the server address for your OpenAI-compatible provider." | Fill in **Base URL** in Settings › AI. |
| "Ollama is not running yet. Set it up below." | Start Ollama from the same page. |
| "Download a local model below, then choose it." | Download an Ollama model and click **Use this model**. |

See [Models and keys](/docs/using/models-and-keys/).

### A key was rejected or could not be saved

| Message | Cause | Fix |
| --- | --- | --- |
| "That key was rejected by" followed by the provider's name | The provider did not accept the key. Cilica does not keep a rejected key. | Check the key with your provider and paste it again. |
| "Saved. Cilica could not check the key just now." | The key is saved, but the provider could not be reached to test it. | Check your connection. The **Status** row shows whether it works. |
| "Cilica could not save the key in your keychain. Check that the keychain is unlocked and try again." | Your system's keychain is locked or unavailable. | Unlock it, then save the key again. |

### Meeting notes were not written

- "Transcript saved", followed by the reason: no model is set up. The transcript is safe. Click **Open settings** and set up a provider, so your next meetings get notes. The meeting you just recorded does not get them by itself: open it and ask Cilica to write notes from the transcript.
- "Meeting notes not written": the provider failed. Click **Try again** on the toast.
- "Meeting notes not written", saying the meeting has no transcript to summarise: nobody was heard. Trying again will not help. See [The transcript is empty](#the-transcript-is-empty).

### Cilica stopped part way

| Message | What to do |
| --- | --- |
| "Cilica stopped after 40 steps. Ask it to continue if there is more to do." | Ask it to continue. |
| "The answer was cut off because it ran long. Ask Cilica to continue." | Ask it to continue. |
| "That message is too long. Shorten it or put the text in a note and ask about the note." | Messages are limited to 20,000 characters. |
| "This note changed after Cilica suggested this edit. Ask Cilica again for a fresh suggestion, or reject this one." | Ask again. |

### Problems with your server's models

| Message | What to do |
| --- | --- |
| "You've used this month's Cilica allowance." | Wait for the renewal date in the message, or choose another provider in Settings › AI. |
| "Cilica's server is busy right now. Try again in a minute." | Try again shortly. |
| "The server doesn't offer" a model "any more. Pick another model in Settings › AI." | Choose another model. |
| "Your session on the server has ended. Sign in again in Settings › Account and sync." | Sign in again. |

## Sign-in and sync

### Cilica cannot reach or use the server

| Message | Fix |
| --- | --- |
| "Cilica could not reach" the server. "Check the address and your internet connection, then try again." | Check the address and your connection. |
| The server "doesn't look like a Cilica server. Check the address with whoever runs it." | Check the address. |
| "Use https:// for this server." | Cilica only connects without encryption to a server on the same computer. Use the `https` address. |
| "This server needs a newer version of Cilica. Update Cilica, then try again." | Update Cilica in Settings › General. |
| "This server is too old for this version of Cilica. Ask whoever runs it to update it." | Ask whoever runs the server. |
| "The sign-in ran out before it was finished in your browser." | Cilica waits 15 minutes for your browser to send you back. Start again and allow it in the browser. |
| "The sign-in was cancelled in your browser." | Start again if that was a mistake. |
| "Cilica couldn't get ready to sign in." | Cilica could not listen on your computer for the browser to come back. Try again, and restart Cilica if it keeps happening. |
| "Cilica could not use your keychain. Check that it is unlocked, then try again." | Unlock your system's keychain. |

### Sync is paused or not syncing

Open Settings › Account and sync and read the **Sync** row.

| It says | Cause | Fix |
| --- | --- | --- |
| Off | This computer has not unlocked your notes yet. | Unlock it. See below. |
| Offline | The server cannot be reached. | Nothing is lost. Changes are kept and sync when it can be reached. Check your connection, then click **Sync now**. |
| Storage full | Your account's storage is full. New images and recordings wait on your computer. Text keeps syncing. | Make room, or upgrade your plan. |
| Not syncing | Your plan does not include sync. Changes stay on your computer, and everything already on the server still downloads. | Change your plan with whoever runs the server. |
| Problem | The message says what went wrong. | Follow the message. If it mentions disk space, free some on your computer. |

If you see "Signed out of" followed by the server's name, the server ended your session. Your notes are still on your computer. Sign in again.

### A device is waiting to be approved

**What you see:** the new computer shows a 6-digit code, in two groups of three, and "Waiting for your other device."

**Fix:** open Cilica on a computer or browser where your notes already open. A dialog asks whether to allow the new device. Check the codes match, click **The codes match**, then **Allow**.

- If no dialog appears, make sure the other device is online and signed in to the same account. The web editor checks for requests every 30 seconds.
- A request lasts 10 minutes. After that you see "Nobody approved this computer in time." Ask again.
- "Your other device declined." means someone clicked **Deny**. If that was a mistake, ask again.
- If you have no other device to hand, use your passkey or recovery key instead.

### You cannot unlock

| Message | Fix |
| --- | --- |
| "The recovery key has a typo. Check it against the one you saved, then try again." | Check each character. Hyphens, spaces and capitals do not matter. |
| "That recovery key doesn't unlock this account." | You may have a key for another account, or one you have since replaced. Use the latest key you saved. |
| "This passkey can sign you in but can't unlock your notes." | Try a passkey saved in iCloud Keychain, Google Password Manager or a security key, or use another way to unlock. |
| "The passkey page in your browser expired. Try again, and touch your passkey within 10 minutes." | Try again. |
| The server "doesn't offer passkeys for unlocking." | Approve from another device, or use your recovery key. |
| "This computer was removed from your account." | Approve it again from another device, or use your recovery key. |

If Settings › Account and sync says your encrypted notes and keys on the server were deleted when your account started over, someone started the account over from the browser. Click **Continue** to make new keys on this computer. If it was not you, change your password.

If you have lost every device, passkey and your recovery key, see "If you lose every way in" in [Encryption and unlocking](/docs/using/encryption-and-unlocking/).

## Sharing and the web editor

### A shared link will not open

| The page says | Cause | Fix |
| --- | --- | --- |
| "Part of this link is missing" | The end of the link was cut off. The part after `#` holds the secret that opens the note. | Copy the whole link again, or ask whoever shared it to send it again. |
| "This link was turned off" | The note's owner turned the link off. | Ask them for a new link. |
| "This server can't open shared links yet. Ask whoever runs it to update Cilica's server." | The server is missing what it needs to open links. | Tell whoever shared the note. |
| "This link doesn't open the note it points to." | The link is wrong or damaged. | Ask for it again. |
| "This browser couldn't load what Cilica needs to open the note." | The page did not load fully. | Reload the page. |

### The web editor will not open

| The page says | Cause | Fix |
| --- | --- | --- |
| "This server doesn't have the web editor installed. Use Cilica on your computer, or ask whoever runs the server." | The server was set up without the web editor. | Use the desktop app, or ask whoever runs the server. |
| "The web editor is turned off on this server. Use Cilica on your computer, or ask whoever runs the server." | Whoever runs the server turned it off. | The same. |
| "Your plan doesn't include the web editor. Upgrade your plan to use Cilica in your browser, or use Cilica on your computer." | Your plan on this server leaves it out. | Upgrade, or use the desktop app. |
| "Only notes shared with you open here" | Your plan opens the web editor for shared notes only. | Write your own notes in the desktop app. |
| "This browser couldn't start Cilica" | The page could not start. | Click **Try again**, or try another browser. |

If you run the server, see [self-hosting troubleshooting](/docs/self-hosting/troubleshooting/).

## Updates

| Message | Fix |
| --- | --- |
| "Cilica could not reach GitHub. Check your connection and try again." | Check your connection. |
| "The latest release is still being published. Try again in a few minutes." | Wait a few minutes. |
| "The update's signature did not match, so it was not installed. Download it from GitHub instead." | Download the latest version from the [releases page](https://github.com/CilicaApp/client/releases). |
| On macOS or Linux, a message that Cilica could not replace itself | On macOS, move Cilica to your Applications folder and try again. On Linux, make sure you can write to the folder that holds the AppImage. A `.deb` install updates through your package manager instead. |
| On Windows, a message that Cilica could not start the update's installer | Try again, or download Cilica Setup from the [releases page](https://github.com/CilicaApp/client/releases). |

## Windows and Linux

Cilica runs on macOS, Windows and Linux. A few things work differently on Windows and Linux:

- **Windows:** meeting detection watches the default microphone only and cannot see meetings in a browser. An unsigned installer may trigger a SmartScreen warning.
- **Linux:** call audio is captured through PipeWire. Meetings in a browser are not detected. Only the AppImage updates itself. A `.deb` install updates through your package manager.
- **Both:** finding text in images, and installing Ollama for you, are macOS only. Install Ollama from ollama.com yourself.

If something does not work on Windows or Linux, please [report it](/docs/using/get-help/).

## Still stuck

See [Get help](/docs/using/get-help/) for how to report a problem and what to include.

## Related

- [Record a meeting](/docs/using/record-a-meeting/)
- [Transcription](/docs/using/transcription/)
- [Encryption and unlocking](/docs/using/encryption-and-unlocking/)
- [Get help](/docs/using/get-help/)
