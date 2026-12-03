---
title: "Self-hosting overview"
description: "What the Cilica server does, the parts it is made of, what it can and cannot see, and where to start."
---

The Cilica server is the program behind sync, sharing and the other features that need more than one computer. You can run it yourself, on your own machine, for yourself or your team.

The desktop app works without any server. A server adds the things below, and your notes stay end-to-end encrypted on the way through it.

:::flow
laptop | Your devices | Make and hold the keys
> Encrypted on the device | sealed
server | Your server | Keeps an encrypted copy
> Stored encrypted | sealed
backup | PostgreSQL and files | On disk or in an S3-compatible bucket
:::

## What a server adds

- **Sync.** Notes, files, people, transcripts and tasks follow you between your computers. The server keeps an encrypted copy, so a new computer can download everything.
- **Sharing.** Share a note with named people who have an account on the same server, or with anyone who has its link.
- **Live collaboration.** See who else is in a shared note, with their cursors, as they edit.
- **The web editor.** Cilica in a browser at `/app`, served by your server.
- **Passkey unlock.** Unlock your notes on a new computer or browser with a passkey.
- **Models through the server.** Cilica, the assistant in the app, can use models you set up on the server with your own provider keys.
- **Cloud transcription through the server.** The app can send meeting audio to a transcription provider you set up, using the server's key.
- **Remote scheduled tasks.** A scheduled task can run on the server while your computers are off.
- **Accounts, organisations and plans.** You decide who can sign up and what each person or team can use.
- **An admin dashboard and a management API.** The dashboard is built in at `/admin`. The API offers the same actions to other systems.

Everything except sync is optional. Some features need extra setup, which the pages below cover.

## The parts

| Part | Needed | What it is |
| --- | --- | --- |
| Server process | Yes | One program, `cilica-server`. It serves the API, the account pages and the dashboard, and runs background jobs. |
| PostgreSQL | Yes | The only service the server requires. It holds accounts, plans, the audit log and the encrypted notes. The job queue lives here too. |
| File storage | Yes | Encrypted files and large snapshots. A folder on disk by default, or any S3-compatible bucket. |
| Reverse proxy with TLS | Yes, in production | The server does not handle TLS itself. Caddy or nginx sits in front of it. |
| Email provider | In practice, yes | SMTP, Resend or Postmark. Without one, only the owner can sign in. |
| Valkey | No | A Redis-compatible store. Needed only when you run more than one server node. |
| Web editor build | No | Comes from the app's repository, as a release the server pins or as your own build. Powers `/app`, shared links, passkey unlock and starting over. |
| Task runner | No | A second program, `cilica-task-runner`, built from the app's repository. Runs remote scheduled tasks. |

There are no published Docker images or binaries of the server. Every install builds from a checkout of the [server repository](https://github.com/CilicaApp/server).

## What the server can and cannot see

Encryption keys are made on people's devices and never reach the server in a form it can open. The dashboard states the boundary in the same terms.

:::columns left=server right=lock
### What the server can see
- Accounts and emails
- Device names
- Sizes and timestamps
- Who shares with whom

---

### What stays sealed
- Note titles and notes
- Transcripts
- Attachments
- People and voiceprints
- Settings
:::

The server also sees the things any web service sees or counts: IP addresses and browser user agents of sessions, how much each account used each model or transcription provider, and the schedules of remote tasks.

### Three exceptions people opt in to

Three features send content through the server in the clear. Each one is off until you set it up on the server, and each person chooses to use it in the app.

- **Models through the server.** Prompts and replies, which include whatever note text Cilica sends to the model, pass through the server's memory and go to the model provider under your provider account. The server does not store or log them.
- **Cloud transcription through the server.** Audio and the transcript that comes back pass through the server's memory and go to the transcription provider. The server does not store or log them.
- **Remote scheduled tasks.** To run a task, the task runner on your server opens a key that the person's device handed over. That key opens the person's personal notes for the length of the run. The app tells the person this when they turn a task on: "The server will be able to read your notes while this task runs."

If you do not set up a provider or install the task runner, none of these paths exist on your server. The [security model](/docs/self-hosting/security-model/) page goes into detail.

## Licence

The server is source-available under the Cilica Server License. It is free for personal use and for organisations of up to 10 people. It is not open source. The desktop app is open source under the AGPL-3.0. See [Licence](/docs/self-hosting/licence/).

## Which page next

Read these in order.

:::cards
- [Requirements](/docs/self-hosting/requirements/) {art=book}: What you need before you start.
- [Licence](/docs/self-hosting/licence/) {art=check}: Check that your use is covered.
- [Quick start with Docker Compose](/docs/self-hosting/quick-start/) {art=server}: Install the server with Docker.
- [Run the single binary](/docs/self-hosting/single-binary/) {art=plug}: Install it this way if you do not use Docker.
- [Reverse proxy](/docs/self-hosting/reverse-proxy/) {art=lock}: Put TLS in front of the server.
- [First run](/docs/self-hosting/first-run/) {art=key}: Create the owner and connect the app.
:::

Then finish the setup with [Email](/docs/self-hosting/email/), [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/), [Providers](/docs/self-hosting/providers/) and [Optional parts](/docs/self-hosting/optional-parts/).

## Related

- [Requirements](/docs/self-hosting/requirements/)
- [Quick start with Docker Compose](/docs/self-hosting/quick-start/)
- [Security model](/docs/self-hosting/security-model/)
- [Backup and restore](/docs/self-hosting/backup-and-restore/)
