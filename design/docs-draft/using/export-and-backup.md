---
title: Export and back up
description: Export a note as a Markdown file with its images, back up Cilica's data folder yourself, and see how sync relates to backup.
---

You can export any note as a Markdown file. To protect everything at once, back up Cilica's data folder, or sign in to a server so that an encrypted copy is kept there.

## Export a note as Markdown

1. Open the note.
2. Open the **More** menu at the top right of the note.
3. Choose **Export as Markdown…**.
4. Pick where to save the file. The suggested name is the note's title with `.md` on the end.

A message confirms the export and shows where the file was saved.

Export takes one note at a time. There is no command to export every note or a whole category.

### What the file contains

The export is a plain `.md` file that other Markdown editors can open.

| Part | Detail |
| --- | --- |
| Properties | The note's YAML block, if it has one, at the top. |
| Title | A `# Title` heading, unless the note's text already starts with it. |
| Body | The note's text as Markdown. For a meeting, this includes the summary Cilica wrote and your own notes. |
| Images | Copied into an `attachments/` folder next to the file, so the image links in the Markdown keep working. |

Keep the `.md` file and its `attachments/` folder together when you move them.

### What is not exported

- The transcript of a meeting.
- The meeting's audio.
- Quotes picked out of a meeting, which Cilica shows under the transcript and not in the note.
- Version history.
- The note's category.
- Conversations with Cilica about the note.

Markdown is the only export format.

### Copy a note instead

To paste a note into another app, choose **Copy as Markdown** in the same menu. The note's Markdown goes to the clipboard.

### In the web editor

**Export as Markdown…** works in the web editor too. The browser downloads the `.md` file.

## Back up the data folder yourself

Cilica has no backup button. Everything apart from your keys is in one folder, so you can back that folder up with whatever you already use for the rest of your computer.

| Platform | Data folder |
| --- | --- |
| macOS | `~/Library/Application Support/app.cilica.desktop` |
| Windows | `%APPDATA%\app.cilica.desktop` |
| Linux | `~/.local/share/app.cilica.desktop` |

To see the exact path, go to **Settings › General**, find the **About** group and look at **Your data**.

### Make a copy

1. Quit Cilica. If it stays in the menu bar or tray, quit it from there.
2. Copy the whole data folder to your backup location.
3. Open Cilica again.

Quit first, because the database is written to while Cilica runs and a copy made at that moment can be incomplete. Copy the whole folder, not only `cilica.db`: the files beside it can hold recent changes, and your images and recordings are in their own folders.

If your computer is already backed up as a whole, for example by Time Machine, the data folder is in your user folder and is normally included.

### What a copy does not include

- Your keys. API keys and encryption keys are in the operating system's keychain, not in the folder. After restoring to another computer, enter your API keys again.
- Meeting audio older than the **Keep recordings for** setting in **Settings › Recording**. Cilica deletes old audio files, 30 days by default, and keeps the transcripts and notes.

The `models/` folder holds downloaded speech models. You can leave it out of a backup to save space, and download the models again later.

### Restore a copy

1. Quit Cilica.
2. Put the copied folder back at the data folder path, replacing what is there.
3. Open Cilica.

> **Warning:** Restoring replaces everything in the data folder. Notes written since the copy was made are lost unless you export them first.

See [Where your notes live](/docs/using/where-notes-live/) for what each file in the folder is.

## How sync relates to backup

When you sign in to a Cilica server, sync keeps an encrypted copy of your notes on the server. If you lose your computer, sign in on a new one, unlock it, and your notes come back. In that sense sync is a backup. It has limits that you should know.

:::columns left=server right=laptop
### What the server copy holds

- Notes, with their categories, transcripts and images.
- Saved people.
- Scheduled tasks and conversations with Cilica.
- Most settings.

---

### What it does not hold

- Meeting audio, unless you turn on **Back up recordings** in **Settings › Account and sync**. It is off by default and is set per computer. Recordings are large and count towards your storage.
- Version history.
- The record of what Cilica did.
- Your model provider, its models and your API keys.
- Speech models.
:::

### Sync copies deletions too

Sync makes every device match. A note you move to Trash is in Trash everywhere, and when it is deleted for good it is gone from the server copy too. Sync does not keep older copies for you to go back to. If you want a copy from a point in time, back up the data folder as well.

### You need a way back in

The server copy is encrypted with keys that only your devices hold. Signing in with your password does not open it. On a new computer, you unlock your notes with another of your devices, a passkey or your recovery key.

> **Warning:** If you lose every device, every passkey and your recovery key, nobody can open the server copy, and it cannot be reset for you. Save your recovery key somewhere safe when Cilica shows it.

See [Accounts and servers](/docs/using/accounts-and-servers/) and [Encryption and unlocking](/docs/using/encryption-and-unlocking/). If you run your own server, backing up the server itself is covered in [Backup and restore](/docs/self-hosting/backup-and-restore/).

## Related

- [Where your notes live](/docs/using/where-notes-live/)
- [Import from other apps](/docs/using/import/)
- [Encryption and unlocking](/docs/using/encryption-and-unlocking/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: The copy-and-restore procedure for the data folder is not described in the code or docs and has not been tested. Confirm it, including restoring onto a computer that is signed in to a server (device keys are in the keychain, not the folder). -->
<!-- CHECK: "Sync does not keep older copies" and "deleted for good is gone from the server copy" follow from Trash state syncing and note versions not syncing. Confirm the server keeps no recoverable history of deleted notes. -->
<!-- CHECK: "Quotes are not exported" is inferred: the summary's Quotes section is lifted out of the note body and shown under the transcript, and export writes only properties, title, body and images. Confirm. -->
<!-- CHECK: The Time Machine sentence is general macOS behaviour, not something from the code. Keep or drop. -->
<!-- CHECK: Linux data folder path is Tauri's default and unverified on a real install. -->
<!-- CHECK: The server-side plan feature named "backup" does nothing and is not mentioned here, per the writing rules. -->
<!-- CHECK: Which settings sync is summarised as "most settings". The full list is in the inventory (7.6) and belongs on the accounts page. -->
