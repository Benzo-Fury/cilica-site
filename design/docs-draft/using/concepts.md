---
title: Concepts
description: A glossary of the words Cilica uses, from notes and categories to recovery keys, each with a link to its full page.
---

This page explains the words you meet in Cilica, in one or two sentences each. Follow the links for the full pages.

## Notes and structure

- **Note.** A page of Markdown with a title. Notes are kept in a local database on your computer, not as files. See [Where your notes live](/docs/using/where-notes-live/).
- **Category.** A named group of notes in the sidebar. A note is in one category or none, and categories do not nest. Notes with no category sit at the top of the sidebar and are called **Notes** in menus. See [Organise your notes](/docs/using/organise/).
- **Tag.** A word that starts with `#`, such as `#pricing` or `#area/topic`, typed anywhere in a note. Tags are plain text that Cilica styles, searches and shows in the graph. See [Links, tags and properties](/docs/using/links-tags-properties/).
- **Property.** A line in the YAML block at the very top of a note's Markdown. The editor hides the block. Cilica uses a few properties itself, such as `aliases`, and keeps any others as written. See [Links, tags and properties](/docs/using/links-tags-properties/).
- **Link.** A reference to another note, written `[[Title]]`. Often called a wikilink. Click it to open the note, or to create the note if it does not exist yet. See [Links, tags and properties](/docs/using/links-tags-properties/).
- **Embed.** A link written `![[Title]]`. It shows the other note's name with a short preview of its text.
- **Connections.** The section under a note that lists what links to it, shows mentions that are not linked yet, and draws a small graph of its neighbours. See [Graph view](/docs/using/graph/).
- **Graph.** A map of your notes and the links between them. See [Graph view](/docs/using/graph/).
- **Version.** A saved earlier state of a note. Cilica keeps one every few minutes while you write and before every change the assistant makes. See [Organise your notes](/docs/using/organise/).
- **Trash.** Where deleted notes wait for 30 days before they are deleted for good. See [Organise your notes](/docs/using/organise/).
- **Home.** The page shown when no note is open. It shows one small fact drawn from your last week of notes and meetings. See [Home](/docs/using/home/).

## The assistant

- **Cilica.** The built-in assistant, which shares the app's name. It can search, read and change your notes when you ask. It runs on a language model that you choose. See [Ask Cilica](/docs/using/ask-cilica/) and [Models and keys](/docs/using/models-and-keys/).
- **Conversation.** One thread of messages between you and Cilica. Conversations are deleted after a set time, which you can change. The changes Cilica made to your notes stay.
- **Suggestion.** A change that Cilica wants to make but needs you to approve first, shown as a card. Edits show what would change, with **Accept** and **Reject**. Deleting, merging and moving many notes always ask first. See [Review and undo changes](/docs/using/review-and-undo/).
- **Cilica activity.** The record of everything Cilica read or changed, with an **Undo** while it still applies. Find it at the foot of the Settings page list. See [Review and undo changes](/docs/using/review-and-undo/).
- **Scheduled task.** An instruction that Cilica runs on a schedule, such as the built-in "Notes review". A task leaves suggestions for you to approve. See [Scheduled tasks](/docs/using/scheduled-tasks/).

## Meetings

- **Meeting.** A note made from a recording. It has a transcript and, once the recording stops, a summary written by Cilica. See [Record a meeting](/docs/using/record-a-meeting/).
- **Recording.** The audio of a meeting: your microphone and the call audio, captured on your computer with no bot joining the call. See [How recording works](/docs/using/how-recording-works/).
- **Transcript.** The words spoken in a meeting, labelled by speaker and time. Every note has a **Notes** panel and a **Transcript** panel. See [Transcription](/docs/using/transcription/).
- **Summary.** What Cilica writes into a meeting note after the recording stops: a summary, decisions, action items and open questions. See [Summaries](/docs/using/summaries/).
- **Your notes.** Anything you typed in a meeting note yourself. Cilica keeps it under a "Your notes" heading below the summary.
- **Saved person.** Someone Cilica knows by voice, listed under **Saved people** in the sidebar. Name a speaker once and Cilica names them in later meetings. See [Speakers and people](/docs/using/speakers-and-people/).
- **Voiceprint.** What Cilica learns about a Saved person's voice so that it can recognise them. See [Speakers and people](/docs/using/speakers-and-people/).

## Accounts and sync

Cilica works fully without an account. These terms matter only if you sign in.

- **Account.** Your sign-in on a Cilica server. What an account includes comes from its server. See [Accounts and servers](/docs/using/accounts-and-servers/).
- **Server.** The computer that keeps an encrypted copy of your notes and syncs them between your devices. It is either Cilica Cloud or a server that you or your team run. See [Accounts and servers](/docs/using/accounts-and-servers/) and the [self-hosting overview](/docs/self-hosting/overview/).
- **Device.** A computer or browser that is signed in to your account. A new device has to be unlocked before it can open your notes.
- **End-to-end encryption.** Your notes are encrypted on your devices before they reach the server, with keys that only your devices hold. Three optional features send content through the server unencrypted while you use them: the server's own models, cloud transcription through the server, and tasks run on the server. See [Encryption and unlocking](/docs/using/encryption-and-unlocking/) and [Privacy](/docs/using/privacy/).
- **Recovery key.** A 56-character key that Cilica shows once when it makes your encryption keys. It unlocks your notes on a new device when you have no other device or passkey to hand. Nobody can reset it for you. See [Encryption and unlocking](/docs/using/encryption-and-unlocking/).
- **Passkey.** A way to sign in and unlock your notes on a new computer or browser with one touch, such as Touch ID, Windows Hello, your phone or a security key. See [Encryption and unlocking](/docs/using/encryption-and-unlocking/).
- **Web editor.** Cilica in a browser, served by your server. It covers writing and organising notes. Recording, the assistant and imports stay in the desktop app. See [Web editor](/docs/using/web-editor/).

## Related

- [Write your first note](/docs/using/first-note/)
- [FAQ](/docs/using/faq/)

<!-- CHECK: "Turn" and "proposal" from the brief are internal terms. The app's own copy says "conversation" and "suggestion", so the glossary uses those. Confirm the other pages (ask-cilica, review-and-undo) use the same words. -->
<!-- CHECK: "Jottings" is not a word the app uses. The app's heading is "Your notes", which the glossary lists instead. -->
<!-- CHECK: "Space" appears in the app only once ("Every note, file and space you own" on the start-over page) and is otherwise internal. Left out of the glossary. -->
<!-- CHECK: "Wikilink" is not used in the app's copy (it says "link"). The glossary lists "Link" and mentions the common name once. -->
<!-- CHECK: The end-to-end encryption entry names the three opt-in features where content passes through the server in the clear. Confirm the wording matches the privacy and security pages. -->
