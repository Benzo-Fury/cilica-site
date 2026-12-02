---
title: Master key
description: What CILICA_MASTER_KEY protects on a Cilica server, how to generate one, and how to rotate it step by step.
---

`CILICA_MASTER_KEY` is the one secret the server needs from you. It protects the server's own secrets, such as provider keys and email credentials. It does not protect people's notes: those are encrypted with keys that exist only on their devices.

## What it protects

Every key the server uses for its own purposes is derived from the master key. That covers:

- **Secrets stored in the database.** AI and transcription provider keys, the SMTP address and email API key, webhook secrets, API key signing secrets, the task runner's identity and the task keys handed to it, emails waiting to be sent, and two-factor secrets and backup codes. Each is encrypted with a key derived from the master key and tied to the row it belongs to, so a sealed value copied to another row won't open.
- **Sign-in sessions.** The secrets that sign session cookies.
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

> **Warning:** Back the key up somewhere separate from your database backups. If you lose it, the server can't read any of its stored secrets and you have to enter them all again. If someone else gets it together with your database, they can read those secrets. See [Back up and restore](/docs/self-hosting/backup-and-restore/).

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
6. Remove `CILICA_MASTER_KEY_PREVIOUS` from every node.
7. Store the new key in your backup place and retire the old one.

If the log says this instead, keep `CILICA_MASTER_KEY_PREVIOUS` in place:

```text
some secrets couldn't be re-sealed; keep CILICA_MASTER_KEY_PREVIOUS until they're fixed or removed
```

It means at least one stored secret couldn't be opened and sealed again. Replace the affected secret in the dashboard (a provider key or the email credentials, say), then wait for the next hourly run.

### What stops working briefly

At the moment of the restart:

- **Browsers sign in again.** Anyone signed in with a session cookie is signed out.
- **Short-lived tokens stop working.** That covers the tickets for live connections, the signed upload and download links on disk storage, shared-link sessions and the tokens of task runs. They last minutes to hours and new ones are issued with the new key.

Stored secrets keep working throughout, because the server can open them with either key until the re-seal is done. People's notes are not touched.

## Related

- [Configuration](/docs/self-hosting/configuration/)
- [Back up and restore](/docs/self-hosting/backup-and-restore/)
- [Security model](/docs/self-hosting/security-model/)

<!-- CHECK: "Sign-in sessions: the secrets that sign session cookies" and whether the desktop app's bearer session survives a rotation. The README only says browsers with a session cookie sign in again; confirm the desktop app stays signed in. -->
<!-- CHECK: Step 6: confirm whether removing CILICA_MASTER_KEY_PREVIOUS needs a restart of every node and whether it is safe to leave it set for a while. -->
<!-- CHECK: The fix for "some secrets couldn't be re-sealed" (replace the affected secret in the dashboard) is my reading; the log gives only a count. Confirm how an operator finds which secret failed. -->
<!-- CHECK: What happens to people mid-action at a rotation (live connections, uploads in progress, task runs in flight) is not described beyond "short-lived tokens stop working"; add detail if known. -->
<!-- CHECK: The pre-rotation note (upgrade, wait an hour) restates the inventory's "$ba$2$" Better Auth note in plain words; confirm it is still needed and from which version. -->
