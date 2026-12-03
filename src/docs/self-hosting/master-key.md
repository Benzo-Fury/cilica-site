---
title: "Master key"
description: "What CILICA_MASTER_KEY protects on a Cilica server, how to generate one, and how to rotate it step by step."
---

`CILICA_MASTER_KEY` is the one secret the server needs from you. It protects the server's own secrets, such as provider keys and email credentials. It does not protect people's notes: those are encrypted with keys that exist only on their devices.

## What it protects

Every key the server uses for its own purposes is derived from the master key. That covers:

- **Secrets stored in the database.** AI and transcription provider keys, the SMTP address and email API key, webhook secrets, API key signing secrets, the task runner's identity and the task keys handed to it, emails waiting to be sent, and two-factor secrets and backup codes. Each is encrypted with a key derived from the master key and tied to the row it belongs to, so a sealed value copied to another row won't open.
- **Browser sign-in sessions.** The secrets that sign session cookies. The desktop app's sessions don't depend on them.
- **Short-lived tokens.** The tickets for live connections, the signed links for uploading and downloading files on disk storage, shared-link sessions and the tokens given to task runs.
- **Log fingerprints.** Email addresses appear in logs only as a short fingerprint keyed from the master key.

It does not open notes, transcripts, attachments or shared notes. The server holds those as ciphertext and never has their keys.

There is one exception to understand. If people let the server run their scheduled tasks, each task's key is sealed to the task runner, and the runner's identity is sealed with the master key. Whoever holds the master key, the database and the runner can open those task keys. See [Security model](/docs/self-hosting/security-model/).

## Generate a key

A master key is 32 random bytes, base64-encoded. The server generates one for you:

```bash
cilica-server keygen
```

On Docker Compose:

```bash
docker compose run --rm server keygen
```

From a source checkout:

```bash
bun src/main.ts keygen
```

Paste the output into `CILICA_MASTER_KEY`. The server refuses to start with a value that isn't exactly 32 bytes of base64.

> **Warning:** Back the key up somewhere separate from your database backups. If you lose it, the server can't read any of its stored secrets: you have to enter them again, and reset everyone's two-factor sign-in. If someone else gets it together with your database, they can read those secrets. See [Back up and restore](/docs/self-hosting/backup-and-restore/).

If you lose the key, admins who sign in with a passkey can still open the dashboard and reset two-factor for everyone else. An admin who only uses an authenticator app can't get in, so turn off their two-factor from the server itself:

```sh
docker compose exec server /app/cilica-server reset-two-factor admin@example.com
```

They then sign in with their password and set up two-factor again.

## Rotate the key

Rotate the key if it may have been exposed, or on whatever schedule your own rules ask for.

> **Note:** If you are rotating on a server you haven't upgraded for a while, upgrade first and leave it running for at least an hour before you rotate. The hourly re-seal job moves some older sign-in values onto the current format, and that has to happen before the key changes.

1. Generate a new key with `cilica-server keygen`.
2. On every node, set the new key as `CILICA_MASTER_KEY` and the old key as `CILICA_MASTER_KEY_PREVIOUS`.
3. Restart every node together, not one at a time. A node still running with the old key can't read secrets that another node has already sealed with the new one.
4. Wait for the re-seal to finish. Nodes with the `worker` role re-seal every stored secret with the new key when they start, and again every hour.
5. Look for this line in a worker node's log:
   ```text
   every secret is sealed with the current master key; CILICA_MASTER_KEY_PREVIOUS can be removed once every node runs with the new key
   ```
   It is written at the `info` level, so `CILICA_LOG_LEVEL` must be `info` or `debug` for you to see it. It repeats every hour while the old key is still set.
6. Remove `CILICA_MASTER_KEY_PREVIOUS` from every node, and restart each node. A node reads it only when it starts, so you can restart them one at a time.
7. Store the new key in your backup place and retire the old one.

Leaving `CILICA_MASTER_KEY_PREVIOUS` set for a while does no harm to the server, but whoever has the old key can still open your secrets until you remove it.

If the log says this instead, keep `CILICA_MASTER_KEY_PREVIOUS` in place:

```text
some secrets couldn't be re-sealed; keep CILICA_MASTER_KEY_PREVIOUS until they're fixed or removed
```

It means at least one stored secret couldn't be opened with either key. To find which, look for `warn` lines with the message `a sealed value couldn't be re-sealed`. Each one names the kind of secret in `target` and its row in `rowKey`:

| `target` | What to do |
| --- | --- |
| `setting` | Enter the setting again in the dashboard, such as the SMTP server or the email API key. |
| `ai-provider`, `transcription-provider` | Enter the provider's key again on **Services**. |
| `webhook` | Rotate the endpoint's secret on **Developers**. |
| `api-key` | Create a new key, then revoke the old one. |
| `runner-key`, `remote-task` | Give the task runner a new key on **Services**, section **Remote tasks**. |
| `job`, `failed-job` | An email that can no longer be opened, so it will never be sent. The person asks for a new link. The dashboard can't remove a failed job, so this line repeats. Once it is the only kind left, you can remove `CILICA_MASTER_KEY_PREVIOUS` anyway: that email is lost either way. |
| `auth:two-factor-secret`, `auth:backup-codes` | Reset that person's two-factor sign-in on **People**. |

Then wait for the next hourly run.

### What stops working briefly

At the moment of the restart:

- **Browsers sign in again.** Anyone signed in with a session cookie, in the dashboard or the web editor, is signed out. Desktop apps stay signed in.
- **Short-lived tokens stop working.** That covers the tickets for live connections, the signed upload and download links on disk storage, shared-link sessions and the tokens of task runs. They last minutes to hours and new ones are issued with the new key.

Stored secrets keep working throughout, because the server can open them with either key until the re-seal is done. People's notes are not touched.

## Related

- [Configuration](/docs/self-hosting/configuration/)
- [Back up and restore](/docs/self-hosting/backup-and-restore/)
- [Security model](/docs/self-hosting/security-model/)
