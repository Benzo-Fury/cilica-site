---
title: Where your notes live
description: Where Cilica keeps notes, images, recordings and keys on your computer, how to move them to a new one, and how to remove them.
---

Cilica keeps everything on your computer: your notes in a local database, your images and recordings in folders beside it, and your keys in the operating system's keychain. Nothing is sent anywhere unless you sign in to a server or choose a cloud service.

## The data folder

All of Cilica's data, apart from keys, is in one folder.

| Platform | Data folder |
| --- | --- |
| macOS | `~/Library/Application Support/app.cilica.desktop` |
| Windows | `%APPDATA%\app.cilica.desktop` |
| Linux | `~/.local/share/app.cilica.desktop` |

Cilica shows the exact path on your computer. Go to **Settings › General**, find the **About** group and look at **Your data**. You can select and copy the path from there.

On Windows, Cilica also keeps caches in `%LOCALAPPDATA%\app.cilica.desktop`. Nothing you wrote is stored there.

## What is in the folder

| Item | What it holds |
| --- | --- |
| `cilica.db` | A SQLite database with your notes, their version history, transcripts, categories, Saved people and their voiceprints, scheduled tasks, conversations with Cilica, the record of what Cilica did, and your settings. |
| `cilica.db-wal`, `cilica.db-shm` | Working files that belong to the database. They can hold recent changes, so treat the three files as one. |
| `attachments/` | The images in your notes. Each file is named after its content. |
| `recordings/` | Meeting audio, one Ogg Opus file per meeting note. |
| `models/` | Downloaded speech and speaker models. These can be downloaded again. |
| `backups/` | A one-time copy of the database that Cilica made before an earlier upgrade changed how notes are stored. |

### Recordings are removed after a while

By default Cilica keeps meeting audio for 30 days, then deletes the audio file. The transcript and the note stay. Change this in **Settings › Recording** with **Keep recordings for**: **7 days**, **30 days**, **90 days** or **Always**. Old files are removed when Cilica starts. Deleting a meeting note for good deletes its recording too.

## Keys are in your keychain

API keys and encryption keys are never stored in the database or the data folder. They are kept in your operating system's keychain under the service name `app.cilica.desktop`.

| Platform | Where keys are kept |
| --- | --- |
| macOS | Keychain |
| Windows | Credential Manager, as entries ending in `.app.cilica.desktop` |
| Linux | Secret Service |

Cilica keeps these kinds of key there:

- The API key for your model provider, if it needs one.
- API keys for cloud transcription services.
- API keys for apps you import from.
- Your sign-in session for a Cilica server.
- Your end-to-end encryption keys, if you are signed in.

Once a key is saved, Cilica never shows it again.

## What this means for other editors

Your notes are written in Markdown, but they are not stored as `.md` files. Each note lives in the database, so you cannot open the data folder in another editor and work on your notes there.

- To use a note elsewhere, export it. See [Export and back up](/docs/using/export-and-backup/).
- To bring files from another editor into Cilica, import them. See [Import from other apps](/docs/using/import/).

> **Warning:** Do not edit `cilica.db` with other tools, and do not delete files from `attachments/` by hand. A note whose image file is gone shows "Image missing".

## Move to a new computer

### With a server

If you are signed in to a Cilica server, sign in to the same account on the new computer and unlock it. Your notes, transcripts, images, categories, Saved people, tasks and most settings sync down.

Some things do not travel with sync:

- Meeting audio, unless **Back up recordings** is on for the old computer.
- Version history and the record of what Cilica did.
- Your model provider, its models and every API key. Set these up again.
- Speech models. Download them again.

See [Accounts and servers](/docs/using/accounts-and-servers/) and [Encryption and unlocking](/docs/using/encryption-and-unlocking/).

### Without a server

Cilica has no built-in way to move its data, but the data folder holds everything except your keys. You can copy it yourself.

1. Quit Cilica on the old computer. If it stays in the menu bar or tray, quit it from there.
2. Copy the whole data folder to the same location on the new computer.
3. Install Cilica on the new computer and open it.
4. Enter your API keys again in **Settings › AI** and **Settings › Transcription**. Keys do not come across, because they are in the old computer's keychain.

## Remove everything

Removing the app does not remove your notes. To erase Cilica completely, remove three things: the app, the data folder and the keychain entries.

### macOS

1. Quit Cilica.
2. Move Cilica from Applications to the Trash.
3. Delete `~/Library/Application Support/app.cilica.desktop`.
4. Open Keychain Access, search for `app.cilica.desktop` and delete the entries.

If Cilica installed Ollama for you, Ollama stays in `~/Applications`. Remove it separately if you no longer want it.

### Windows

1. Open Windows **Settings › Apps**, find Cilica and choose to uninstall it. Cilica Setup opens.
2. Turn on **Also delete notes, recordings and settings**. It is off by default.
3. Choose **Remove Cilica and notes**.

With the switch on, Setup deletes both data folders and Cilica's saved keys from Credential Manager. This cannot be undone. With it off, your notes stay, and installing Cilica again picks up where you left off.

### Linux

1. Remove the `.deb` package, or delete the AppImage.
2. Delete `~/.local/share/app.cilica.desktop`.
3. Remove the entries for `app.cilica.desktop` from your keyring.

> **Warning:** Deleting the data folder deletes every note, transcript and recording on this computer for good. Export what you want to keep first.

If you are signed in to a server, the encrypted copy on the server is separate. Deleting local data does not delete it.

## The web editor

In a browser, the web editor keeps your keys and an encrypted copy of your notes in that browser's own storage. Signing out deletes both from the browser. See [Web editor](/docs/using/web-editor/).

## Related

- [Export and back up](/docs/using/export-and-backup/)
- [Privacy](/docs/using/privacy/)
- [Accounts and servers](/docs/using/accounts-and-servers/)

<!-- CHECK: Linux data folder path (~/.local/share/app.cilica.desktop) is Tauri's default and unverified on a real install. -->
<!-- CHECK: The "Move without a server" steps (copy the data folder while Cilica is quit) are not a tested or documented procedure. Confirm it works across computers, and whether a signed-in account behaves correctly after a hand copy (device keys do not come across). -->
<!-- CHECK: macOS and Linux removal steps are inferred from code (no uninstaller exists). Confirm the Keychain Access search term and the Linux keyring wording. -->
<!-- CHECK: Whether keys left under the legacy app.margin.desktop keychain service are removed by Windows uninstall is unverified. Margin is not mentioned on this page. -->
<!-- CHECK: The data folder can also contain claude-bridge/ and a temporary Ollama download. Both are left out on purpose. Other per-device UI state (window size, localStorage) lives outside the data folder at an unverified path. -->
<!-- CHECK: Whether an account "start over" deletes local copies of notes on a desktop is unverified, so the page does not mention it. -->
<!-- CHECK: How to delete the server copy of an account's data (beyond "Start over") is not covered here. Confirm which page owns it. -->
