---
title: Web editor
description: Use Cilica in a browser at your server's /app address, unlock the browser, and see what works there and what needs the desktop app.
---

The web editor is Cilica in a browser. It is served by your server at its `/app` address, for example `https://notes.example.com/app`, and it opens the same notes you sync from the desktop app.

Your notes are decrypted in the browser, not on the server. That is why a browser has to be unlocked like any new computer.

## What you need

- An account on a Cilica server. See [Accounts and servers](/docs/using/accounts-and-servers/).
- A server that has the web editor installed and turned on. Not every server does.
- A plan on that server that includes the web editor. Without one, you can still open notes that other people shared with you.

## Open the web editor

1. Go to your server's address followed by `/app`.
2. Sign in if the server asks.
3. Unlock the browser, as described below.

The web editor always belongs to the server you opened it from. There is no server choice inside it.

## Unlock a browser

Signing in does not open your notes. They are encrypted with keys that only your devices hold, so the browser needs a copy of them. The page shows where your keys are and asks how you want to unlock.

| Way | What you do |
| --- | --- |
| Use your passkey | Touch ID, Windows Hello, your phone or a security key. The prompt opens in the page. Shown when your account has a passkey. |
| Approve from another device | Open Cilica on a device where your notes already open, check that it shows the same 6-digit code as the browser, and choose **Allow**. If the code is different, deny it. |
| Use your recovery key | Type the 56-character key Cilica showed when it made your keys. |

Each way is explained in [Encryption and unlocking](/docs/using/encryption-and-unlocking/).

If the browser is the first place you have ever used your account, there is nothing to unlock. Cilica makes your keys in the browser and shows your recovery key. Save it before you go on.

Once unlocked, the browser keeps your keys and an encrypted copy of your notes, so they open quickly next time. Both are stored only in that browser.

## Signing out wipes the browser

In the web editor, signing out removes the browser from your account.

> **Warning:** Signing out deletes your keys and your notes from that browser. Your notes are still on the server and on your other devices, but the browser has to be unlocked again next time.

1. Open Settings › **Account and sync**.
2. Click **Sign out and remove this browser**.
3. Confirm with **Sign out**.

Cilica first tries, for up to 10 seconds, to send any changes that have not synced yet. Then it deletes the keys and the stored notes.

### If the browser holds your only keys

If no other device and no passkey can unlock your account, the browser has the only copy of your keys. Cilica warns you before you sign out: after that, only your recovery key can open your notes.

The dialog offers two fixes before you go: **Make a new recovery key**, or **Add a passkey that unlocks**. Do one of them unless you are sure you have your recovery key. Clearing the browser's site data has the same effect as signing out, without the warning.

## What works in a browser, and what needs the desktop app

:::columns left=browser right=laptop
### Works in the browser
- Reading, writing and organising your notes, with the same editor as the desktop app.
- Search, links, tags and the graph.
- Notes shared with you, editing together and presence.
- Managing who has access to a note that is already shared.
- Exporting a note as Markdown. The file downloads through the browser.
- Approving a new computer. The same "Allow" dialog appears, and the web editor checks for requests every 30 seconds while the page is in view.
- Adding a passkey, and making a new recovery key.
- Three settings pages: Account and sync, Appearance and Keybinds.

---

### Needs the desktop app
- **Recording meetings, live transcripts and the Transcript panel.** Recording needs your computer's microphone and call audio.
- **Cilica, the assistant, with scheduled tasks and Cilica activity.** The assistant runs on your computer.
- **Saved people.** Voices are learnt on your computer.
- **Import.** Imports read files and apps on your computer.
- **Note history.** Versions are kept on each computer and do not sync.
- **Inserting an image.** Images you added on a computer still show once that computer has synced.
- **Sharing a note for the first time.** Sharing starts in the desktop app. After that you can manage it in the browser.
- **Removing other devices.** Removing a device changes your encryption key, which the desktop app does.
- **The swear jar and achievements.** These are counted on each computer.
- **The other settings pages.** Recording, Transcription, AI, Sounds and the rest have nothing to set in a browser.
:::

If you try something a browser cannot do, Cilica says: "That isn't available in the browser. Open Cilica on your computer to use it."

## Only shared notes

If your plan does not include the web editor, you can still open it for notes other people have shared with you. Cilica tells you when it opens:

```text
Only notes shared with you open here
Your plan includes the web editor for notes others share with you. Your own notes stay in Cilica on your computer.
```

In this mode only shared notes are listed, and you cannot create notes of your own. Write your own notes in Cilica on your computer.

## If the web editor is turned off

Whoever runs the server can turn the web editor off. Browsers that are already signed in stop within about 30 seconds. The desktop app carries on as before.

## Related

- [Encryption and unlocking](/docs/using/encryption-and-unlocking/)
- [Share a note](/docs/using/share-a-note/)
- [Accounts and servers](/docs/using/accounts-and-servers/)
- [Troubleshooting](/docs/using/troubleshooting/)

<!-- CHECK: in "only shared notes" mode the new-note controls still show and fail with an error when clicked (the code never hides them); the page only says you cannot create notes there -->
<!-- CHECK: "Search, links, tags and the graph" in the web editor: inferred from the web editor hiding only the listed desktop-only features; confirm each works in a browser -->
<!-- CHECK: "Clearing the browser's site data has the same effect as signing out" is taken from the key backup notice in the web editor -->
<!-- CHECK: whether the web editor is usable on phone browsers is not stated anywhere; the page does not mention phones -->
