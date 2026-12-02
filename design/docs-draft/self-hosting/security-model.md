---
title: Security model
description: What a Cilica server can and cannot see, how keys reach a new device, the three opt-in exceptions, and how the server protects itself.
---

This page is for people who run a Cilica server and for anyone deciding whether to trust one. It says where the trust boundary is, what a server could do if it turned hostile, and where the boundary has exceptions.

In short: notes are encrypted on people's devices and the server stores and relays ciphertext. It holds no content and no content keys. Three features that a person can turn on pass content through the server in the clear while they run. They are described below, plainly.

## The trust boundary

:::columns left=lock right=server
### Ciphertext
- Notes, records, files and attachments
- Live presence in a shared note
- Every key the server stores for someone

---

### Metadata in the clear
- Accounts, devices and sessions
- The size, time and writing device of each stored item
- Who shares with whom
- Usage, task schedules and the audit log
:::

### What is ciphertext

Everything a person writes or records is encrypted on their device before it is sent, and signed by the device that made it:

- Notes, as a log of encrypted edits and encrypted snapshots.
- Records that follow the person between devices: categories, people, voiceprints, transcripts, tasks and synced settings.
- Files and attachments, each with its own key that exists only inside an encrypted record.
- Live presence in a shared note, such as cursors and selections. It is relayed and never stored.
- Every key the server stores for someone: account keys sealed to each device, the recovery wrap, passkey wraps, shared-note keys sealed to each member, and shared-link keys.

The server never has the keys to any of it. It can't read a note title, a note, a transcript, an attachment, a person's contacts, a voiceprint or a synced setting.

### What the server holds in the clear

A server has to know some things to do its job. An operator, and anyone who obtains the database, can see:

| Kind | What |
| --- | --- |
| Accounts | Name, email address, whether it is verified, role, suspension state, password hash, passkeys, organisations and plan. |
| Devices | Name, platform, public keys, when each was added, last seen and removed. |
| Sessions | When each started, its IP address and its user agent. |
| Stored items | For each note, record and file: an id, its size, which device wrote it, when, and whether it was deleted. Storage used per account. |
| Sharing | Who owns each shared note, its members and roles, who added whom, open invites with their email addresses, and shared links with when they were made and turned off. |
| Usage | Per account: AI tokens and credits by model, and transcription seconds by provider. |
| Server-run tasks | Schedule, time zone, model, when each run happened and whether it worked. Never a task's name, prompt or result. |
| Audit log | Every admin change and some account events, with the actor and their IP address. |
| Live connections | Which notes each connection follows, and the timing and size of what passes. |

IP addresses are also used, briefly, as keys for rate limits.

So a server knows who uses it, when, how much, from where and who shares with whom. It does not know what anyone wrote.

## How keys reach a new device

Keys are made on people's devices and nowhere else. The server publishes each account's public keys and its list of devices, and it checks signatures on everything it is asked to store. A stolen session is not enough to add a device or obtain a key. A new device or browser gets the account's keys in one of three ways:

- **Approval from another device.** The new device asks. A device that is already signed in shows the request, and both screens show a 6-digit pairing code derived from the new device's keys. When the person confirms the codes match, the old device seals the keys to the new one. If a server swapped in keys of its own, the codes would differ.
- **Recovery key.** Shown once when encryption is set up. The server stores the account keys wrapped under it and can't open the wrap. The device fetches the wrap and opens it locally.
- **Passkey.** The browser derives a key from the passkey and opens a wrap the server stores. The value the passkey produces never leaves the browser.

Approval from another device looks like this.

:::flow
laptop | New device | Asks, and shows a 6-digit pairing code
> The request
laptop | Signed-in device | The person confirms the codes match
> Keys sealed to the new device | sealed
laptop | New device | Now holds the account's keys
:::

Someone who has lost every device, their recovery key and their passkeys can start over: the server deletes everything encrypted for that account and the person makes new keys. The account stays. No admin can do this for them, and no admin can recover their notes.

Removing a device moves the account to new keys, and every shared note the account is in is marked for a new key too.

## What a malicious server could do

Suppose the server, or whoever controls it, turns hostile.

**It could:**

- Read all the metadata above.
- Refuse service, delete data, or hold back changes from some devices.
- Show a device an older version of something it once stored (replay).
- Read anything that passes through the three opt-in features below.

**It could not:**

- Read notes, files, transcripts or keys.
- Forge or alter content. Every item is signed by its author's device, and devices reject anything that doesn't verify.
- Add a device to an account, or give itself a shared note's key. Devices check certificates and key grants against account keys they already hold.
- Swap someone's keys without it showing. The app remembers the keys of people you share with, warns when they change and offers safety codes you can compare in person.

The web editor is the desktop app's code running in a browser, and the server delivers that code. A hostile server could deliver different code. If that matters to you, use the desktop app, which is open source and doesn't take its code from the server.

## The three opt-in exceptions

Three features send content through the server in the clear. Each is off until an admin sets it up and a person chooses to use it. None of them changes what is stored: sync and sharing stay end-to-end encrypted.

### The server as AI provider

When a person picks this server as where Cilica's models come from, their prompts and the replies pass through the server's memory unencrypted and go to the upstream provider under the operator's account. Prompts contain whatever note text Cilica sends to the model. The server does not write them to the database, the job queue, logs or the audit log. It records only token counts for metering.

### Cloud transcription through the server

When a person picks cloud transcription through this server, their audio and the resulting transcript pass through the server's memory unencrypted and go to the transcription provider the admin chose. They are not stored or logged. The server records only the seconds used.

### Tasks run on the server

A person can let the server run a scheduled task while their computers are off. Their device hands over a task key, sealed so that only the server's task runner can open it. During a run the runner, a separate process, opens the key, reads the notes in the task's scope, works through the AI gateway above and writes back a result sealed to the person.

Be clear about what that key is. It opens the person's whole personal space, not only the notes in the task's scope: the runner honours the scope, the key does not enforce it. And the runner's own identity is stored sealed under `CILICA_MASTER_KEY`. So whoever controls the host, the master key and the runner can open a task key, and with it every personal note of that account. The app says this before a person agrees: "The server will be able to read your notes while this task runs."

If you don't want that capability on your server, turn remote tasks off in **Services**, or don't install the task runner.

## How the server protects its own secrets

- **At rest.** Provider keys, email credentials, webhook secrets and similar values are encrypted with AES-256-GCM under keys derived from `CILICA_MASTER_KEY`. Each value is tied to the row it belongs to, so one copied to another row won't open. See [Master key](/docs/self-hosting/master-key/).
- **Tokens and API keys.** Stored as SHA-256 hashes and compared in constant time. They are shown once, when made.
- **Passwords.** Hashed with Argon2id. The server asks for 10 to 256 characters and a verified email address. A reset signs the account out everywhere.
- **Never returned.** The dashboard and API say whether a secret is set and let you replace it. They never show it again.
- **Not in logs.** Logs are redacted by field name and email addresses appear only as fingerprints. See [Logs and health](/docs/self-hosting/logs-and-health/).

## Admin protections

- Admins must have a passkey or two-factor sign-in before the dashboard opens.
- Dashboard sign-ins last 12 hours.
- Destructive actions need a sign-in less than 5 minutes old.
- Roles limit what each admin can do, and the server enforces them on every request.
- Admins can't sign in as someone else. The server has no impersonation feature.
- The dashboard can be moved to its own port, kept off the internet. The server decides by which port took the request, not by a header.

See [Admin dashboard](/docs/self-hosting/admin-dashboard/).

### The audit log can't miss a change

Every change made through the dashboard or the management API is written to the audit log in the same database transaction as the change itself. Either both happen or neither does. The log is append-only: the database refuses to update or delete its rows.

## Browser protections

- **Cross-site requests.** A request that changes something and carries a cookie must come from the server's own pages. The server checks its origin. Requests from the desktop app carry a token, not a cookie, and are not affected.
- **Content Security Policy.** Every page allows scripts, styles, fonts and connections from the server itself only, and can't be framed. The web editor adds a per-response style nonce, Trusted Types and cross-origin isolation.
- **Transport.** When the public address is `https`, the server sends HSTS for two years, subdomains included.
- **No third parties.** No page loads anything from another site. Fonts and icons are served by the server.

## Upstream address checks

An admin can make the server call other hosts: AI and transcription providers, and webhook receivers. To stop that being used to reach your internal network:

- The server resolves each address and checks it against private and local ranges, when it is saved and again on every call.
- It then connects to the address it checked, so a DNS answer that changes in between makes no difference.
- It never follows redirects.
- Public hosts must use `https` (or `wss`).

Webhooks to private addresses are refused unless you set `CILICA_WEBHOOKS_ALLOW_PRIVATE=true`. Providers on private addresses are allowed by default, so a local Ollama works. Set `CILICA_PROVIDERS_ALLOW_PRIVATE=false` to refuse them.

People's own credentials are never passed on to a provider. The server uses its own key and returns only the reply.

## Client addresses

Rate limits, API key allowlists and the audit log use each request's client address. The server works it out itself: the connection's address, or behind a proxy the entry your proxy added, as set by `CILICA_TRUSTED_PROXIES` or `CILICA_CLIENT_IP_HEADER`. A client can't choose its own address by sending a header. See [Reverse proxy](/docs/self-hosting/reverse-proxy/).

## No telemetry

The server never phones home. It sends no usage data, has no licence server to contact and makes no outgoing requests except the ones you configure: your database and storage, your email provider, your AI and transcription providers, and your webhook receivers.

## The formats

The exact constructions, key types, byte layouts and test vectors are in [`docs/sync/crypto.md`](https://github.com/Benzo-Fury/cilica/blob/main/docs/sync/crypto.md) in the app repository. In brief: XChaCha20-Poly1305 for content, a chunked stream of the same for files, HPKE (X25519, HKDF-SHA256, ChaCha20-Poly1305) for wrapping keys, Ed25519 for signatures and HKDF-SHA256 for deriving keys. The same Rust code runs in the desktop app, the web editor (as WebAssembly) and the task runner.

## Related

- [Master key](/docs/self-hosting/master-key/)
- [Admin dashboard](/docs/self-hosting/admin-dashboard/)
- [Privacy](/docs/using/privacy/)
- [Encryption and unlocking](/docs/using/encryption-and-unlocking/)

<!-- CHECK: The link to crypto.md assumes the app repo's default branch is `main` and the file is public at that path (https://github.com/Benzo-Fury/cilica/blob/main/docs/sync/crypto.md). -->
<!-- CHECK: "The web editor … A hostile server could deliver different code" is my own (standard) caveat about server-delivered web code; it is not in the inventory. Confirm you want it published, and its wording. -->
<!-- CHECK: "Refuse service, delete data, or hold back changes" and "Show a device an older version (replay)" expand the inventory's "can withhold or replay, not forge" (plan §6). Confirm what replay protection clients have, if any, so the claim is neither over- nor understated. -->
<!-- CHECK: "audited pure-Rust crates" (crypto.md wording) is deliberately not repeated: which crates have had which audits isn't verified. -->
<!-- CHECK: The "Accounts" metadata row lists "passkeys" and the TOTP secret is omitted (it is stored encrypted under a master-key-derived secret); confirm the row. -->
<!-- CHECK: "Usage: AI tokens and credits by model, transcription seconds by provider" from the `usage_event` description; confirm no request-level metadata beyond that is kept. -->
<!-- CHECK: "Each is off until an admin sets it up and a person chooses to use it": true for AI and transcription (need a provider) and tasks (need runner + provider), but the settings and the default plan have them on by default once those parts exist. Confirm the sentence. -->
<!-- CHECK: "Removing a device moves the account to new keys": the rotation happens when a device of the account performs it; confirm timing wording. -->
<!-- CHECK: CSP summary: "Every page allows scripts, styles, fonts and connections from the server itself only" simplifies (img/font allow data:, web editor allows the S3 endpoint for downloads and 'wasm-unsafe-eval'). Confirm the simplification is acceptable. -->
<!-- CHECK: "makes no outgoing requests except the ones you configure" is my restatement of "telemetry off; never phones home; no licence server"; confirm nothing else (for example update checks or DNS for passkey metadata) goes out. -->
<!-- CHECK: The licence text anticipates a licence key check that doesn't exist yet; "has no licence server to contact" is true today. Revisit if a check is added. -->
<!-- CHECK (internal, do not publish): "Roles limit what each admin can do" vs the accounts.create role finding. -->
