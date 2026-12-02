---
title: Settings
description: A reference to every settings page in Cilica, in order, with each setting's options and default.
---

This page lists every setting in Cilica, page by page, in the order the pages appear. Each section links to the page that explains the area in full.

## Open Settings

Press <kbd>Cmd</kbd>+<kbd>,</kbd>, or <kbd>Ctrl</kbd>+<kbd>,</kbd> on Windows and Linux. Settings opens inside the main window, not in a window of its own. Press <kbd>Esc</kbd> to go back.

The pages, in order:

1. General
2. Account and sync
3. Appearance
4. Keybinds
5. Recording
6. Transcription
7. AI
8. Sounds
9. Under **Your data**: Import, Swear jar and Achievements

Below the pages are two links to other views: **Cilica activity** and **Trash**.

Every page can also be found from the command palette. Press <kbd>Cmd</kbd>+<kbd>K</kbd>, or <kbd>Ctrl</kbd>+<kbd>K</kbd> on Windows and Linux, and type the page's name.

> **Note:** The [web editor](/docs/using/web-editor/) has three of these pages only: Account and sync, Appearance and Keybinds.

## General

| Group | Setting | What it does | Options | Default |
| --- | --- | --- | --- | --- |
| Startup | Open Cilica when you log in | Starts Cilica when you log in to your computer, so it can listen for meetings. | On, off | Off |
| Writing | Check spelling | Underlines misspelt words as you type. Right-click one for suggestions. | On, off | On |
| Writing | Shrink large images | Resizes images wider or taller than 2560 px when you add them, so notes take less space. Animated GIFs are kept as they are. | On, off | Off |
| Writing | Find text in images | Reads the words in your images on your computer, so search and Cilica can find them. Nothing leaves your computer. Shown on macOS only. | On, off | On |
| Tabs | Open notes in tabs | Keeps several notes open in a bar along the bottom of the window. A note you only look at shares one preview tab. Notes you create or write in keep their own. Middle-click a note to open it in a new tab. | On, off | Off |
| Language | Safe for work | Cilica keeps its own words clean and puts the swear jar away. Your notes and transcripts stay as they are. See [Small touches](/docs/using/small-touches/). | On, off | Off |
| Updates | Install updates automatically | New versions download in the background and apply when Cilica restarts. | On, off | On |
| Updates | Updates | Shows your version and the state of the last check. The button changes from **Check for updates** to **Download** to **Restart to update**. | Button | n/a |
| Help | Keyboard shortcuts | **Show shortcuts** opens every shortcut on one sheet. | Button | n/a |
| Help | Setup | **Run setup again** goes through permissions, models, imports and appearance again. Nothing you set up is lost. | Button | n/a |
| About | Version | The version of Cilica you are running. | Read only | n/a |
| About | Your data | The folder that holds your notes database, recordings and models. You can select and copy the path. | Read only | n/a |

Cilica's interface is in English. There is no language setting for the interface.

Cilica checks for updates 30 seconds after it starts and then every six hours. With **Install updates automatically** off, it tells you when a version is available and waits for you to install it.

See [Where notes live](/docs/using/where-notes-live/) for the data folder.

## Account and sync

What this page shows depends on whether you are signed in. See [Accounts and servers](/docs/using/accounts-and-servers/) and [Encryption and unlocking](/docs/using/encryption-and-unlocking/).

### Not signed in

| Setting | What it does | Options | Default |
| --- | --- | --- | --- |
| Where should your notes sync? | Chooses the server to sign in to. | Cilica Cloud, Your own server | Cilica Cloud |
| Server address | For your own server: its address. **Look up** checks it and shows what it offers. | An address such as `notes.example.com` | Empty |
| Sign in | Opens the server's sign-in page in your browser. Nothing changes on your computer until you are signed in. | Button | n/a |

### Signed in

| Group | Setting | What it does | Options | Default |
| --- | --- | --- | --- | --- |
| Account | Your name and email | **Sign out** ends the session on this computer. Your notes stay. | Button | n/a |
| Account | Server | **Change server** signs you out first, then lets you pick another. Not shown in the web editor. | Button | n/a |
| Sync | Sync | Shows the state of sync and when it last ran. **Sync now** starts a sync. | Button | n/a |
| Sync | Storage | What your account keeps on the server, encrypted. Images and backed-up recordings count toward it. Hidden when the server does not report usage. | Read only | n/a |
| Sync | Back up recordings | Also sends this computer's meeting recordings, so they are on your other devices and kept if this one is lost. They are large and count toward your storage. Notes and transcripts sync either way. Set for each computer. | On, off | Off |
| Plan | Your plan | The plan's name, its state and what it includes, as your server reports them. Buttons for **Upgrade**, **Manage billing**, **Privacy** and **Support** appear when whoever runs the server has set those links. | Read only | n/a |
| Passkeys and recovery key | Each passkey | Shows whether the passkey unlocks your notes or only signs you in. **Remove** takes it off your account. | Button | n/a |
| Passkeys and recovery key | Add a passkey | Adds a passkey that signs you in and unlocks a new computer or browser with one touch. | Button | n/a |
| Passkeys and recovery key | Recovery key | **Make a new one** replaces your recovery key. The old one stops working. | Button | n/a |
| Devices | Each device | The computers and browsers on your account, with when each was last seen. **Remove** signs a device out and changes your encryption key. | Button | n/a |

The Passkeys and Devices groups appear once this computer has unlocked your notes.

## Appearance

See [Appearance](/docs/using/appearance/) for each theme.

| Group | Setting | What it does | Options | Default |
| --- | --- | --- | --- | --- |
| None | Light or dark | Every theme has both. Auto follows your computer. All day and Open water follow the clock instead, and Night sky stays dark. | Auto, Light, Dark | Auto |
| None | Theme | Sets the colours and paints a pixel landscape behind the window. Plain has no landscape. | Still: Plain, Ridgeline, Dusk, Pines, Mesa, Ocean, City. Living: All day, Four seasons, Night sky, Open water | Plain |
| None | Sightings | Lists what you have seen pass through Open water on this device. Shown only while Open water is the theme. | Read only | n/a |
| None | Serif headings | Sets note titles and headings in Newsreader. Shown only under a theme with a landscape. | On, off | On |
| None | Frosted controls | Menus, toasts and floating controls blur what is behind them. Turn off for solid surfaces. | On, off | On |
| Notes | Note font | The typeface your notes are written in. | Sans, Serif, Mono | Sans |
| Home | When no note is open | Keeps one Home face, or lets Home show a different one each time. See [Home](/docs/using/home/). | Random, or any one face | Random |

## Keybinds

The Keybinds page lists every action in five groups: General, Notes, View, Recording and Editing. Click a shortcut, then press the new keys. <kbd>Backspace</kbd> clears it and <kbd>Esc</kbd> cancels.

| Control | What it does |
| --- | --- |
| Each shortcut | Click it and press new keys to change it. |
| Reset icon | Appears on a shortcut you have changed. Puts back its default. |
| Reset all shortcuts | Puts every shortcut back to its default. |

See [Keyboard shortcuts](/docs/using/keyboard-shortcuts/) for the defaults and the rules.

## Recording

No bot joins the call. Cilica records your microphone and the call audio on your computer. See [Record a meeting](/docs/using/record-a-meeting/) and [How recording works](/docs/using/how-recording-works/).

| Group | Setting | What it does | Options | Default |
| --- | --- | --- | --- | --- |
| Meetings | Listen for meetings | Notices when a meeting app starts using the microphone. The tray menu's "Listening for meetings" is the same setting. | On, off | On |
| Meetings | When a meeting starts | **Ask first** shows a message with a Record button. **Start recording** starts on its own and shows a message with a way to stop. | Ask first, Start recording | Ask first |
| Meetings | Meeting apps | The apps that count as a meeting when they hold the microphone. Remove an app, add one, or use **Reset list** to put back the defaults. | A list of app names | Zoom, Microsoft Teams, Google Meet, Slack, WhatsApp, FaceTime, Webex, Discord, Around |
| Microphone | Input | The microphone that hears you. Call audio is always captured from your computer's output. | System default, or any input device | System default |
| Permissions | Microphone | Hears you in meetings and voice notes. | Status, with a button to allow it | n/a |
| Permissions | System audio | Hears the other people on the call. macOS may only confirm it once you record. | Status, with a button to allow or check it | n/a |
| Permissions | Accessibility | Reads meeting window titles so Cilica can spot meetings in your browser. Optional. | Status, with a button to allow it | n/a |
| Audio | Keep recordings for | How long the audio files are kept. Transcripts and notes are kept. Only the audio is removed. | 7 days, 30 days, 90 days, Always | 30 days |
| Audio | Recording notice | **Show again** brings back the one-time reminder to tell people you are recording, before the next recording. | Button | Shown once |

Cilica can recognise these apps: Zoom, Microsoft Teams, Google Meet, Slack, WhatsApp, FaceTime, Webex, Discord, Around, Skype and Whereby. Skype and Whereby are not on the default list, so add them by name if you use them. A name Cilica does not recognise has no effect.

Each permission shows as "Allowed", "Not needed", "Waiting for your answer…" or "Not confirmed yet". You can change them later in your system's own settings.

## Transcription

See [Transcription](/docs/using/transcription/) and [Speakers and people](/docs/using/speakers-and-people/).

| Group | Setting | What it does | Options | Default |
| --- | --- | --- | --- | --- |
| Live transcription | Transcribe on | Where speech is turned into text. **This computer** is private and free, and its quality depends on your computer. **Cloud service** gives better live text on any computer, and audio goes to the service you pick. | This computer, Cloud service | This computer |
| Live transcription | Model | With This computer: the speech model. Download one, switch to it, or delete one you are not using. Models download once and work offline. | Base (147 MB), Small (487 MB), Large v3 Turbo (574 MB) | Large v3 Turbo |
| Live transcription | Service | With Cloud service: the service that transcribes. Cilica Cloud is listed first when your server and plan offer it. Cilica asks before any audio is sent. | Soniox, AssemblyAI, Deepgram, OpenAI, Other (OpenAI-compatible), Cilica Cloud | None until you choose |
| Live transcription | Base URL and Model | For Other (OpenAI-compatible): the service's address before `/audio/transcriptions`, and the model's name. | Text | Empty |
| Live transcription | API key | Your key for the service. Stored in your system keychain, never in Cilica's files. Cilica checks it when you save it. | **Save key**, **Replace key**, **Remove** | Empty |
| Live transcription | Status | "Ready" or "Not ready", with the reason. | Read only | n/a |
| Live transcription | Used this month | With Cilica Cloud: how much of the month's transcription you have used. | Read only | n/a |
| Live transcription | Test | With a cloud service: sends an 11-second public-domain speech clip, as a meeting would, and shows what comes back. | **Run test** | n/a |
| After the meeting | Improve the transcript when the meeting ends | Transcribes the whole recording again, carefully, on your computer. It catches words the live transcript missed and takes a few minutes after long meetings. Needs Large v3 Turbo. Shown with This computer only. | On, off | On |
| Speakers | Label speakers | Who tells the voices apart: your computer, the cloud service if it can, or nobody. | This computer, the service's name, Off | This computer |
| Speakers | Recognise saved voices | Names speakers who sound like someone in Saved people, including you, and asks when it is less sure. Needs speakers to be labelled. | On, off | On |
| Language | Spoken language | The language of your meetings. Detecting works for most meetings. Pick one if a meeting mixes languages. | Detect automatically, English, Spanish, French, German, Italian, Portuguese, Dutch, Swedish, Danish, Norwegian, Finnish, Polish, Japanese, Korean, Chinese | Detect automatically |

Once you have transcribed something on your computer, the top of the page shows how much audio has been transcribed there.

With **Label speakers** set to Off, transcript lines carry no speaker names.

## AI

This page sets up the model behind Cilica, the assistant that writes meeting summaries and edits notes when you ask. See [Models and keys](/docs/using/models-and-keys/) and [Ask Cilica](/docs/using/ask-cilica/).

| Group | Setting | What it does | Options | Default |
| --- | --- | --- | --- | --- |
| Model provider | Provider | Where the model runs. **Cilica** appears when the server you are signed in to offers models. | Cilica, Anthropic, OpenAI-compatible, Ollama | Anthropic |
| Model provider | Status | "Ready" or "Not ready", with what is missing. | Read only | n/a |
| Model provider | API key | For Anthropic and OpenAI-compatible: your key. Stored in your system keychain, never in Cilica's files. Cilica checks it when you save it. | **Save key**, **Replace key**, **Remove** | Empty |
| Model provider | Base URL | For OpenAI-compatible: where Cilica sends requests. An address on your own computer works without a key. | An address such as `https://api.openai.com/v1` | Empty |
| Models | Assistant and summaries | The model that answers you and writes summaries. Use the name as your provider lists it. | Text, or a menu with the Cilica provider | `claude-sonnet-5-5` |
| Models | Titles and suggestions | The model for titles and suggestions. A small, fast model is enough. | Text, or a menu with the Cilica provider | `claude-haiku-5-5` |
| Local model | Ollama | For Ollama: downloads and starts Ollama, then lists models to download, use or delete. The model you choose does both jobs above. | A list of models | None until you choose |
| Usage | Used this month | With the Cilica provider: the credits you have used this month and when they renew. | Read only | n/a |
| Changes | Apply edits without asking | Cilica's edits to a note apply at once instead of waiting for your review. Every change is versioned and can be undone. Deleting, merging and moving many notes always ask first, whatever this says. | On, off | Off |
| When you're not asking | Suggest things to do | Shows up to 3 ideas for the open note when no conversation is open. Turn it off and Cilica only uses your model when you ask it something. | On, off | On |
| Conversations | Delete conversations after | Counted from the last message. Changes Cilica made to your notes stay, and stay in Cilica activity. | 1 day, 7 days, 30 days, 90 days, Never | 7 days |

Cilica downloads and installs Ollama for you on macOS only. On Windows and Linux, install it from ollama.com first.

## Sounds

Short cues for moments that matter. Everything else is silent. See [Small touches](/docs/using/small-touches/).

| Group | Setting | What it does | Options | Default |
| --- | --- | --- | --- | --- |
| None | Play sounds | Turns every sound on or off. | On, off | On |
| Moments | Recording started and stopped | Two soft tones that confirm capture began, even when Cilica is behind your meeting app. They play after capture begins and before it ends, so they stay out of the recording. | On, off | On |
| Moments | Notes ready | A chime when the meeting summary is written. | On, off | On |
| Moments | Notes ready sound | Which chime plays. Choosing one plays it. | Chime, Bloom, Ready, Glass | Chime |

## Import

The Import page brings notes, meetings and transcripts from other apps into Cilica. It has no settings to leave on or off. Choose an app under **Import from**, follow its panel, and watch progress under **Importing**. See [Import](/docs/using/import/).

Files and apps on your computer are read there. Cilica only contacts another app's servers when you give it that app's API key.

## Swear jar

See [Small touches](/docs/using/small-touches/). This page is hidden while **Safe for work** is on.

| Group | Setting | What it does | Options | Default |
| --- | --- | --- | --- | --- |
| None | Empty the jar | Clears this week's coins. Past weeks keep theirs. This cannot be undone. | Button | n/a |
| Counting | Swear jar | Counts swears and shows the jar. Off hides its faces on Home too. | On, off | On |
| Counting | Meeting transcripts | Counts everyone who speaks, as their words are transcribed, even while Cilica is in the background. | On, off | On |
| Counting | Notes you write | Counts a swear when you finish the word. Pasted text and Cilica's writing do not count, and deleting a word does not get the coin back. | On, off | On |
| Showing | Show the jar when a coin goes in | Off still counts, quietly. | On, off | On |
| Showing | Pretend price | What each swear would cost, for the small print on Home. The currency comes from your system. | Off, 0.50, 1, 2 | 1 |
| Showing | Clink | A soft clink as a coin lands. Never while recording. Needs **Play sounds** to be on. | On, off | Off |

## Achievements

See [Small touches](/docs/using/small-touches/).

| Setting | What it does | Options | Default |
| --- | --- | --- | --- |
| Tell me when I earn one | Shows a toast at the next quiet moment. Never while recording, and never over what you are typing. | On, off | On |

## Cilica activity and Trash

These two links at the foot of the list open other views.

- **Cilica activity** lists everything Cilica read or changed, with an Undo while it still applies. See [Review and undo](/docs/using/review-and-undo/).
- **Trash** holds notes you moved there. They stay for 30 days, then they are deleted for good. See [Organise](/docs/using/organise/).

## Which settings follow you

When you sign in and sync, these settings follow you to your other devices:

- Theme, light or dark, note font, serif headings and the Home face.
- When a meeting starts, the meeting apps list and how long recordings are kept.
- Spoken language and Recognise saved voices.
- Apply edits without asking, Suggest things to do and Delete conversations after.
- Every sound setting and every swear jar setting.
- Check spelling and Shrink large images.
- Your keyboard shortcuts, Safe for work, Open notes in tabs and the achievement toast.

These stay on each computer: your microphone, speech and voice models, the assistant's provider, models and keys, Open Cilica when you log in, updates, and Back up recordings.

## Related

- [Appearance](/docs/using/appearance/)
- [Keyboard shortcuts](/docs/using/keyboard-shortcuts/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: "Open Cilica when you log in": the app says Cilica "starts in the background"; whether it really starts hidden could not be confirmed, so the page does not say so -->
<!-- CHECK: Settings › Sounds "Interface sounds" switch is left out: no code plays those ticks outside its own preview -->
<!-- CHECK: Settings › AI "Claude Code" provider is left out on purpose (experimental bridge, not for public docs) -->
<!-- CHECK: Settings › AI "Base URL" for Ollama is left out: the row only shows when an address is already saved -->
<!-- CHECK: "Meeting apps" add field suggests any app can be added (its placeholder names an app that can never match); only built-in names work, described here in our own words -->
<!-- CHECK: "Label speakers" Off: the app's hint says the transcript shows You and Others, but the code stores lines with no speaker; the page describes the code -->
<!-- CHECK: "Find text in images" described as macOS only (shown only where the OS supports text recognition) -->
<!-- CHECK: whether "Listen for meetings" (recording.auto_detect) syncs between devices; the inventory lists only detect mode, meeting apps and retention -->
