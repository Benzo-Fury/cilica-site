---
title: Encryption and unlocking
description: How Cilica encrypts synced notes, why to save your recovery key, how to unlock a new computer, and what starting over deletes.
---

When you sign in to a server, your notes are encrypted on your computer before they are sent. The keys stay on your devices, so whoever runs the server stores your notes without being able to read them. This page explains the keys, the three ways to unlock a new computer, and what to do if you lose all of them.

Encryption is not optional and there is nothing to turn on. If you use Cilica on one computer without an account, none of this applies: your notes never leave it.

## How it works, in plain words

- **Your keys are made on your device.** The first time you sign in, Cilica makes your account's keys on that computer and keeps them in your system's keychain. The server gets only a locked copy it cannot open.
- **Everything is locked before it leaves.** Notes, titles, transcripts, images, people and synced settings are encrypted on your computer, then sent.
- **Signing in is not unlocking.** Your password proves who you are to the server. It never opens your notes. Only your devices, your passkeys and your recovery key do.

:::flow
laptop | Your computer | Holds the keys
> Encrypted before it leaves | sealed
server | The server | Stores a copy it cannot read
> Still encrypted | sealed
laptop | Your other computer | Opens the note once it is unlocked
:::

The server can still see some things about your account, such as your email, your device names, how much you store and when. There are also three features you can turn on that send content through the server unencrypted. [Privacy](/docs/using/privacy/) lists all of it.

## Your recovery key

The recovery key is 56 letters and digits, shown as 14 groups of four. Cilica shows it when it makes your keys.

If you lose every device and have no passkey that unlocks, the recovery key is the only way back into your notes. Nobody can reset it for you: not the server, and not whoever runs it.

> **Warning:** Save your recovery key when Cilica shows it. Without it, and without your devices or a passkey, your notes cannot be recovered.

### Save it

1. When the key appears, click **Save as file…** or **Copy**. The file is called "Cilica recovery key.txt".
2. Put it in a password manager, or print it and keep the paper somewhere safe. If you copied it, clear your clipboard afterwards.
3. Click **I've saved it**.
4. Type the last four characters of the key to show you have it.
5. Click **Done**.

Until you finish, Settings › Account and sync shows **Save your recovery key** next to End-to-end encryption.

### Make a new one

If you have lost the key, or think someone else has seen it, replace it.

1. Open Settings › **Account and sync**.
2. Under **Passkeys and recovery key**, find **Recovery key** and click **Make a new one**.
3. Confirm, then save the new key as above.

Your old recovery key stops working, so throw away any copies of it.

## Unlock a new computer

Sign in on the new computer first. See [Accounts and servers](/docs/using/accounts-and-servers/). Cilica then shows your account as **Locked** and offers the ways to unlock that your account has.

:::cards
- [Approve from another device](/docs/using/encryption-and-unlocking/) {art=laptop}: For when you have another computer or browser where your notes already open.
- [Use a passkey](/docs/using/encryption-and-unlocking/) {art=passkey}: One touch, when your account has a passkey that unlocks.
- [Use your recovery key](/docs/using/encryption-and-unlocking/) {art=key}: Type or paste the key Cilica showed when it made your keys.
:::

### Approve from another device

Use this when you have another computer or browser where your notes already open.

1. On the new computer, click **Ask another device**. A 6-digit code appears.
2. On the other device, open Cilica. A dialog asks whether to allow the new one, and shows a code.
3. Check that both devices show the same code.
4. On the other device, click **The codes match**, then **Allow**.

The new computer unlocks by itself.

> **Warning:** If the codes do not match, click **Deny**. Someone else may be trying to read your notes. Allow a device only if it is yours.

A request lasts 10 minutes. If nobody answers in time, ask again. Closing the dialog on the other device leaves the request waiting.

### Use a passkey

Use this when your account has a passkey that unlocks. It is one touch: Touch ID, Windows Hello, your phone or a security key.

1. On the new computer, click **Use passkey**. A page opens in your browser.
2. Click **Use your passkey** on that page and touch your passkey.
3. Go back to Cilica. It unlocks by itself.

Your keys go from the browser page to Cilica sealed, so only Cilica can open them. The page expires after 10 minutes.

This choice appears only when your account has a passkey and your server offers unlocking with one.

### Use your recovery key

1. On the new computer, choose **Use your recovery key**.
2. Type or paste the key. Hyphens, spaces and capitals do not matter.
3. Click **Unlock**.

Cilica tells you as you type how many characters are left, and points out any character that cannot appear in a recovery key.

## Passkeys

A passkey can do two jobs: sign you in to the server, and unlock your notes on a new computer or browser.

### Add a passkey

1. Open Settings › **Account and sync**.
2. Under **Passkeys and recovery key**, click **Add a passkey**. A page opens in your browser.
3. Click **Add a passkey** on that page and follow your browser's prompt.
4. Go back to Cilica. The passkey appears in the list.

Each passkey in the list has a label:

| Label | What it means |
| --- | --- |
| Unlocks | It signs you in and unlocks your notes. |
| Sign-in only | It signs you in but cannot unlock your notes. Some passkeys cannot do both. A passkey saved in iCloud Keychain or Google Password Manager, or a security key, usually can. |
| Not added by you | None of your devices added it, so Cilica never gives it your keys. Remove it unless you know why it is there. |

### Remove a passkey

Click **Remove** next to it and confirm. It stops signing you in. If it could unlock your notes, Cilica also changes your encryption key, so the passkey cannot read anything new.

## Devices

Settings › Account and sync lists every computer and browser on your account under **Devices**, with when each was last seen. The one you are using is marked **This device**.

A device marked **Not approved by you** was not approved by any of your devices. Remove it unless you know why it is there.

### Remove a device

1. Open Settings › **Account and sync** in the desktop app.
2. Under **Devices**, click **Remove** next to the device.
3. Confirm with **Remove**.

The device is signed out, and Cilica changes your encryption key so that device cannot read anything new. Notes already on it stay there. To use it again, approve it from one of your devices or use your recovery key.

You can only remove devices from the desktop app. In the web editor, signing out removes that browser.

### When one device holds the only keys

If no other approved device and no unlocking passkey exists, Settings shows a notice that only this computer has your keys. If you lose it, only your recovery key can open your notes. Add a passkey, or make sure you still have your recovery key.

## If the keys do not match

If the keys a server gives for your account differ from the ones your computer saw before, Cilica stops using them and shows **Stopped** next to End-to-end encryption. Nothing is encrypted to the new keys. Ask whoever runs the server what changed.

## If you lose every way in

If you have no device that still opens your notes, no passkey that unlocks and no recovery key, nobody can open the encrypted copy on the server, Cilica included. The only way forward is to start over.

Starting over deletes the encrypted data on the server so that you can begin again with new keys.

| Deleted for good | Stays yours |
| --- | --- |
| Every note, file and space you own on the server | Your account and email address |
| Your keys, recovery key and devices | Your password and the passkeys you sign in with |
| Links you shared, and notes others shared with you | Your plan |

> **Warning:** Starting over cannot be undone. Before you do it, check every computer and browser you have used. If one still opens your notes, approve the new device from it instead and nothing is deleted.

### Start over

1. On the unlock screen, click **Start over** in the line "Lost all of these?". A page opens in your browser.
2. If the page finds a device or passkey that can still unlock, it offers that first. Use it if you can.
3. Sign in again when asked. Cilica checks it is really you.
4. Read what will be deleted.
5. Type `start over` to confirm.
6. Click **Delete my notes and start over**.

The server emails you to say this happened. Go back to Cilica and it makes new keys. This time, save the recovery key and add a passkey.

Your other devices then show **Started over**, with a **Continue** button to make new keys. If you see that and did not start over yourself, change your password.

## Related

- [Accounts and servers](/docs/using/accounts-and-servers/)
- [Privacy](/docs/using/privacy/)
- [Web editor](/docs/using/web-editor/)
- [Troubleshooting](/docs/using/troubleshooting/)

<!-- CHECK: after an account starts over, are the notes already on a desktop computer kept and re-uploaded under the new keys, or removed? The code only shows server data and the browser's copy being deleted. -->
<!-- CHECK: in the setup walkthrough, the "keys don't match" and "server unreachable" states show a heading with no action button; the page only says to ask whoever runs the server -->
<!-- CHECK: spec says accounts whose recovery key predates a device removal are asked for a new one afterwards; no UI found, so not mentioned -->
<!-- CHECK: "Sign-in only" explanation (which passkeys can unlock) is taken from the app's error message naming iCloud Keychain, Google Password Manager and security keys -->
