---
title: Accounts and servers
description: Use Cilica on one computer, sign in to Cilica Cloud or connect your own server, and see what signing out leaves behind.
---

Cilica works fully on one computer with no account. A server is optional. Connect one when you want an encrypted copy of your notes, the same notes on every device, notes in a browser, or to share a note with someone.

## Three ways to use Cilica

:::cards
- [This computer only](/docs/using/where-notes-live/) {art=laptop}: No account. Nothing is sent anywhere. This is the default.
- [Cilica Cloud](/docs/using/accounts-and-servers/) {art=sync}: A server hosted for you. Nothing to set up.
- [Your own server](/docs/self-hosting/overview/) {art=server}: A Cilica server that you or your team run. Its accounts and plans come from that server.
:::

Cilica Cloud is at `cloud.cilica.si`. You choose in the first step of setup, and you can change your mind at any time in Settings › Account and sync.

Your notes stay on your computer whichever you pick. A server holds an encrypted copy. It does not replace the one you have.

## What a server adds

- **Every device.** Notes, people and meetings on every computer you use.
- **Encrypted backup.** Lose your computer and your notes come back on the next one.
- **Notes in a browser.** Read and write from any computer with the [web editor](/docs/using/web-editor/).
- **Sharing.** Invite people to a note and [edit it together](/docs/using/share-a-note/).

A server can also offer cloud transcription, models for Cilica without your own key, and scheduled tasks that run while your computer is off. Each of those is a separate choice you make after signing in, and each sends content through the server. See [Privacy](/docs/using/privacy/) before turning one on.

## What your account's server decides

An account belongs to one server. That server decides:

- **Who can have an account.** A server can be open to anyone, invite only, open to certain email addresses, or closed to new accounts.
- **What your account includes.** Sync, storage, the web editor, sharing, sharing by link, editing together, cloud transcription, Cilica without your own key, tasks while your computer is off and unlocking with a passkey are each offered, or not, by the server and your plan on it.
- **Limits.** Storage and monthly allowances come from your plan on that server.

Settings › Account and sync shows your plan and what it includes, as the server reports them. For what Cilica Cloud offers, see `https://cilica.si/pricing`.

## Sign in to Cilica Cloud

1. Open Settings with <kbd>Cmd</kbd>+<kbd>,</kbd>, or <kbd>Ctrl</kbd>+<kbd>,</kbd> on Windows and Linux.
2. Choose **Account and sync**.
3. Under **Where should your notes sync?**, choose **Cilica Cloud**.
4. Click **Sign in**. The sign-in page opens in your browser.
5. Sign in or create an account in the browser.
6. Go back to Cilica. The page moves on by itself.

Nothing changes on your computer until you are signed in, and nothing from your notes is sent until encryption is set up.

## Sign in to your own server

1. Open Settings › **Account and sync**.
2. Under **Where should your notes sync?**, choose **Your own server**.
3. Type the server's address in **Server address**, for example `notes.example.com`. Ask whoever runs the server if you do not know it.
4. Click **Look up**.
5. Check the card that appears. It shows the server's name, address and version, what it offers, and who can create an account.
6. Click **Sign in**, and finish in your browser.

Cilica only connects over `https`. The one exception is a server running on the same computer, which may use `http`. Leave any user name and password out of the address: you sign in in your browser.

To run a server of your own, see the [self-hosting overview](/docs/self-hosting/overview/).

## How sign-in works

Signing in always happens in your browser, on the server's own page. Cilica never asks for your email or password inside the app. When you finish in the browser, Cilica comes back to the front by itself.

- Cilica waits up to 15 minutes for you to finish. If the page closed, use **Open the page again**.
- Your session is stored in your system's keychain, not in Cilica's files.
- Signing in does not open your notes. Your password proves who you are to the server. Your notes are opened by encryption keys that only your devices hold.

That last point matters on a second computer. See [Encryption and unlocking](/docs/using/encryption-and-unlocking/).

## After you sign in

Settings walks you through the rest. Steps that do not apply to you are skipped.

1. **Sign in.** In your browser.
2. **Plan.** Only for a new Cilica Cloud account that has no plan with sync yet.
3. **Encryption** or **Unlock.** On your first device Cilica makes your keys. On a later one you unlock it.
4. **Recovery key.** On your first device, save the key Cilica shows you.
5. **First sync.** Each note is encrypted before it leaves your computer. You can leave the page. Sync carries on in the background.

## Sync

Sync runs while you are signed in and your computer has unlocked your notes. It works offline: changes are kept on your computer and sent when the server can be reached.

A small cloud at the end of the Settings row in the sidebar shows the state. Point at it to read it.

| State | What it means |
| --- | --- |
| Synced | Everything is up to date. |
| Syncing | Changes are being sent or fetched. You can keep working. |
| Offline | The server cannot be reached. Changes are kept and sync when you are back online. |
| Problem | Something needs your attention. The message says what. Click the Settings row to open Account and sync. |

In Settings › Account and sync, **Sync now** starts a sync, and **Storage** shows what your account keeps on the server.

### What syncs

- Notes, with their titles, categories, properties and images, including notes in Trash.
- Transcripts and speakers.
- Saved people and their voiceprints.
- Scheduled tasks and their results.
- Your conversations with Cilica.
- Many settings. See [Settings](/docs/using/settings/) for the list.

Meeting recordings sync only when you turn on **Back up recordings**. It is off by default and set for each computer, because recordings are large and count toward your storage.

### What stays on each computer

Note version history, Cilica activity, speech and voice models, the assistant's provider, models and API keys, your microphone choice and window settings do not sync.

## Switch servers

1. Open Settings › **Account and sync**.
2. Click **Change server**.
3. Confirm with **Sign out and change**.
4. Choose the new server and sign in.

Cilica signs you out of the old server first. Your notes stay on your computer.

> **Note:** Cilica does not move the copy of your notes held on one server across to another.

## Sign out

1. Open Settings › **Account and sync**.
2. Click **Sign out**, then confirm.

Signing out of the desktop app:

- Ends your session on the server and removes it from your keychain.
- Stops sync.
- Switches any of the server's services you were using, such as cloud transcription or the server's models, back to what you used before.

It leaves on your computer:

- **Your notes.** All of them stay.
- **Your encryption keys.** Signing in again to the same account unlocks without your recovery key.

Signing out does not take the computer off your account. To do that, remove it from the Devices list on one of your other devices. See [Encryption and unlocking](/docs/using/encryption-and-unlocking/).

> **Warning:** The web editor is different. Signing out of a browser deletes your keys and notes from that browser. See [Web editor](/docs/using/web-editor/).

If the server ends your session, Cilica tells you with the message "Signed out of" followed by the server's name. Your notes are still there. Sign in again to keep using the server.

## If your plan ends

Your notes on your computer are untouched. A plan that has ended keeps working for a short while, shown as **Ending**. After that your account goes back to the plan the server gives everyone. If that plan does not include sync, changes stay on your computer, and everything already on the server can still be downloaded.

## Related

- [Encryption and unlocking](/docs/using/encryption-and-unlocking/)
- [Share a note](/docs/using/share-a-note/)
- [Privacy](/docs/using/privacy/)
- [Self-hosting overview](/docs/self-hosting/overview/)

<!-- CHECK: what happens to notes already on the computer when you sign in to a different server (are they uploaded to the new account?). The app only says moving notes between servers "comes in a later version". -->
<!-- CHECK: the in-app "Set up a server" link opens https://cilica.si/self-host; this page links to /docs/self-hosting/overview/ instead -->
<!-- CHECK: https://cilica.si/pricing is used as the pointer for Cilica Cloud plans (no plan names or prices are stated) -->
<!-- CHECK: the first setup choice is labelled "Just this Mac" in the app; the label contains a word the style rules ban, so the page calls it "This computer only" -->
