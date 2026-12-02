---
title: Install Cilica
description: Download Cilica, install it on macOS, Windows or Linux, go through the six setup steps, and keep it up to date.
---

Cilica is a desktop app. This page covers what you need, how to install it, what the setup window asks, which permissions Cilica requests and how updates arrive.

## What you need

| Platform | Requirement |
| --- | --- |
| macOS | macOS 14.4 or later on Apple silicon. There is no Intel build. |
| Windows | 64-bit (x64) Windows with WebView2. Cilica Setup installs WebView2 if it is missing. |
| Linux | 64-bit (x64), as an AppImage or a `.deb` package. |

macOS 14.4 is the minimum because Cilica records call audio with a system feature that arrived in that version.

On-device transcription needs a speech model, which you download during setup. The models are 147 MB, 487 MB and 574 MB.

## Download

Get the installer for your platform from the latest release on GitHub: <https://github.com/Benzo-Fury/cilica/releases/latest>.

Cilica is distributed directly, not through an app store.

## Install on macOS

1. Open the downloaded disk image (`.dmg`).
2. Drag **Cilica** into **Applications**.
3. Open Cilica from Applications.

The macOS release is signed and notarised by Apple, so it opens like any other downloaded app.

## Install on Windows

Windows ships one file, Cilica Setup (`Cilica_<version>_x64_Setup.exe`).

1. Run the downloaded file.
2. Choose **Options** if you want to change anything:
   - **Folder**: where Cilica is installed. The default is `%LOCALAPPDATA%\Cilica`.
   - **Desktop shortcut**: off by default.
   - **Open Cilica when you sign in**: off by default.
3. Choose **Install**.
4. When Setup finishes, choose **Open Cilica**.

Cilica installs for your user only, so you do not need an administrator. If Cilica is already installed, the same file offers **Reinstall** or **Update** instead, and your notes and settings stay as they are.

## Install on Linux

Download the AppImage or the `.deb` package from the release page.

- **AppImage**: make the file executable, then run it. An AppImage updates itself.
- **`.deb`**: install it with your package manager. A `.deb` install does not update itself.

## Go through setup

The first time Cilica opens, it shows the **Set up Cilica** window before the main window. Choose **Set up Cilica** on the welcome screen to begin.

There are six steps, opened one at a time. A finished step folds to a one-line summary, and you can click that line to change your answer. Most steps have a skip link at the top right. Closing the window at any point finishes setup with what you have chosen so far.

Where the app says "this Mac", it says "this computer" on Windows and Linux.

### 1. How do you want to use Cilica?

:::cards
- [Just this Mac](/docs/using/where-notes-live/) {art=laptop}: The default. Nothing is sent anywhere.
- [Sign in to Cilica](/docs/using/accounts-and-servers/) {art=key}: Signs in to your Cilica account in your browser.
- [Use my own server](/docs/using/accounts-and-servers/) {art=server}: Signs in to a server that you or your team run.
:::

For **Use my own server**, enter a **Server address**, choose **Look up**, then sign in with your browser.

If you sign in, Cilica sets up end-to-end encryption on this computer or asks you to unlock it. When Cilica makes new keys, you cannot leave this step until you have saved your recovery key. See [Accounts and servers](/docs/using/accounts-and-servers/) and [Encryption and unlocking](/docs/using/encryption-and-unlocking/).

### 2. Let Cilica hear your meetings

This step asks for the permissions in the table further down this page. It also holds the **Record when a meeting starts** switch, which is on by default. When it is on, choose what happens under **When a meeting starts**: **Ask me first** (the default) or **Start on its own**.

**Continue** is available once the microphone is allowed. Choose **Not now** to skip, and Cilica asks for the microphone when you first record.

### 3. Transcribe meetings

Choose where speech is turned into text.

- **On this Mac**: a Whisper model that runs on your computer. Audio never leaves it. Pick **Base** (147 MB), **Small** (487 MB) or **Large v3 Turbo** (574 MB). Cilica marks the one that suits your hardware as recommended. Choose **Download**, and carry on while it downloads.
- **Cloud service**: Soniox, AssemblyAI, Deepgram, OpenAI, or **Other** for any OpenAI-compatible service. You paste your own API key, which is saved in your keychain. While you use a cloud service, meeting audio goes to that service with your key.

See [Transcription](/docs/using/transcription/) for the full comparison.

### 4. Connect Cilica to a model

Summaries and the assistant need a language model.

| Choice | What it needs |
| --- | --- |
| **Cilica** | Shown only when you are signed in to a server that offers models. No key. |
| **Anthropic** | Your Anthropic API key. |
| **Ollama** | Runs models on your computer. On macOS, Cilica can download and start Ollama for you. |
| **OpenAI-compatible** | A **Server address**, a **Model** name and an **API key**. |

If you skip this step, meetings are still recorded and transcribed. Summaries wait until you add a model. See [Models and keys](/docs/using/models-and-keys/).

### 5. Bring your notes

Cilica looks for notes from other apps on your computer and shows up to six of them with their note or meeting counts. Pick the ones you want and choose **Import**. Imports run in the background, so you can carry on. You can import at any time later from **Settings › Import**. See [Import from other apps](/docs/using/import/).

### 6. Make it yours

Pick a **Theme** (**System**, **Light** or **Dark**) and a **Note typeface** (**Sans**, **Serif** or **Mono**). Both can be changed later in **Settings › Appearance**.

Choose **Open Cilica** to finish. On the first run, Cilica opens on a note called "Welcome to Cilica" that covers the basics. Delete it whenever you like.

Downloads and imports that are still running when you finish carry on in the background.

### Run setup again

Go to **Settings › General**, find the **Help** group and choose **Run setup again**. Every step shows your current choices, and nothing you set up is lost.

## Permissions

Cilica asks for three permissions, and only these. It does not ask to send notifications.

| Permission | Why Cilica asks | Needed? |
| --- | --- | --- |
| Microphone | To record your side of a meeting and your voice notes. | Yes, to record |
| System audio | To hear the other people on a call. No bot joins the call. | Yes, to capture the others. Without it Cilica records your microphone only. |
| Accessibility | To read window titles, so Cilica can spot meetings held in a browser, such as Google Meet. | Optional, macOS only |

On macOS, the system may only confirm system audio the first time you record. If Cilica can hear only your microphone, it shows a "Recording your microphone only" message. Allow Cilica under **System Settings › Privacy & Security › Screen & System Audio Recording**, then start a new recording.

To check or change a permission later, open **Settings › Recording** and look at the **Permissions** group. Each row shows **Allowed**, or a button to allow it or to open the system settings.

On Windows, only the microphone is checked. There is no prompt: turn on microphone access for desktop apps in the Windows privacy settings. On Linux, Cilica asks for no permissions.

One import needs a permission of its own. If you import from Apple Notes directly, macOS asks whether Cilica may control Notes.

## Update Cilica

Cilica checks for a new version 30 seconds after it opens and every six hours after that. The check goes to the GitHub release page and nowhere else.

- With **Install updates automatically** on (the default), the new version downloads in the background. A message says "Cilica {version} is ready". Choose **Restart** to finish.
- With it off, a message says "Cilica {version} is available". Choose **Install**.

To check yourself, go to **Settings › General**, find the **Updates** group and choose **Check for updates**, then **Download**, then **Restart to update**.

On Windows, restarting hands the update to Cilica Setup, which installs it and opens Cilica again. On Linux, only the AppImage updates itself.

If an update fails with a message that its signature did not match, do not retry. Download the release from GitHub instead.

## Related

- [Write your first note](/docs/using/first-note/)
- [Where your notes live](/docs/using/where-notes-live/)
- [Record a meeting](/docs/using/record-a-meeting/)
- [Troubleshooting](/docs/using/troubleshooting/)

<!-- CHECK: Download link. The page points to https://github.com/Benzo-Fury/cilica/releases/latest (derived from the updater endpoint). Confirm this is where people should download from, or replace with a cilica.si download page. -->
<!-- CHECK: Exact asset names for the macOS .dmg and the Linux AppImage and .deb are not stated; only the Windows file name is confirmed. -->
<!-- CHECK: Windows minimum version. The bundle sets none; docs/spec.md says "Windows 10/11". The page says only "64-bit (x64) Windows". -->
<!-- CHECK: Windows release signing is optional (docs/releasing.md). If releases ship unsigned, add a SmartScreen note ("More info", then "Run anyway"). Left out for now. -->
<!-- CHECK: Linux install steps (making the AppImage executable, installing the .deb) are generic and untested. How a .deb install gets updates ("through the package manager") is unclear without a package repository. -->
<!-- CHECK: Welcome screen copy says "Bring notes from 45 apps" and "You can skip any step". The catalogue has 46 apps, and steps 1 (local choice) and 6 have no skip link. Neither string is quoted. -->
<!-- CHECK: Step 3 shows approximate hourly prices for each cloud transcription service. Left out because third-party prices go stale. -->
<!-- CHECK: Step 4 also offers "Claude Code" (Experimental). Left out on purpose, per the writing rules. -->
<!-- CHECK: The denied-microphone line in setup step 2 says "System Settings" on every OS (COPY ISSUE). Not quoted. -->
<!-- CHECK: The "Recording your microphone only" toast names the macOS settings path on every OS (COPY ISSUE). The page gives that path only for macOS. -->
<!-- CHECK: The first setup choice is quoted exactly as "Just this Mac", although the label contains a word the style rules ban. Another page (accounts-and-servers) reworded it; pick one treatment. -->
