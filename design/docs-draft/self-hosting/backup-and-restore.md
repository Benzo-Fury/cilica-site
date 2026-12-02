---
title: Back up and restore
description: The three things to back up on a Cilica server, example commands for a Docker Compose install, and how to restore them.
---

A Cilica server keeps its data in three places, and a backup needs all three. The server has no backup command of its own: use the tools you already use for PostgreSQL and for files.

## What to back up

| What | Where it is | What it holds |
| --- | --- | --- |
| PostgreSQL | The database in `DATABASE_URL` | Accounts, devices, plans, settings, the audit log, and people's notes and records as ciphertext. |
| File storage | The folder in `CILICA_STORAGE_DIR` (the `blobs` volume, mounted at `/data`, in Docker Compose), or your S3 bucket | Encrypted files and large encrypted snapshots. |
| `CILICA_MASTER_KEY` | Your `.env` file or service environment | The key that opens the server's own secrets. |

The server keeps nothing anywhere else.

> **Warning:** Keep `CILICA_MASTER_KEY` somewhere separate from the database backup, such as a password manager. A database backup without the key can't open the server's secrets. A database backup stored together with the key gives whoever finds it both. During a key rotation, keep `CILICA_MASTER_KEY_PREVIOUS` as well.

### What you lose without the master key

People's notes are not affected. Their keys live on their devices, never on the server, and the master key has nothing to do with them.

What the server can no longer open:

- AI and transcription provider keys.
- The SMTP address and the email API key.
- Webhook secrets and API key signing secrets.
- The task runner's identity. Every server-run task has to be handed over again by its owner.
- Emails waiting to be sent.
- People's two-factor secrets and backup codes.
- Every session. Everyone signs in again.

Provider keys, email credentials and webhook secrets can be entered or rotated again in the dashboard, but it is a lot of work, and the rest can't be brought back. Back the key up.

## What a backup contains

For people's content, a backup holds ciphertext and metadata only. Notes, transcripts, attachments and shared notes are encrypted on people's devices, and nothing in a backup can open them, with or without the master key.

A backup does hold personal data in the clear: names, email addresses, device names, session records with IP addresses and user agents, who shares with whom, and the audit log. It also holds password hashes. Store and delete backups with the same care as the server itself.

## Back up a Docker Compose install

These commands are examples for the `compose.yaml` that ships with the server. Adapt the names, paths and schedule to your own setup, and test a restore before you rely on them.

1. Dump the database to a file on the host:
   ```bash
   docker compose exec -T db pg_dump -U cilica -Fc cilica > cilica-db.dump
   ```
2. Copy the file storage out of the `blobs` volume:
   ```bash
   docker compose cp server:/data/blobs ./cilica-blobs
   ```
3. Store `CILICA_MASTER_KEY` from `.env` in a separate, safe place. You only need to do this once, and again after each rotation.

For a copy where the database and the files match exactly, stop the server first so nothing changes in between, and start it again afterwards:

```bash
docker compose stop server
```

```bash
docker compose start server
```

The database keeps running while the server is stopped, so the dump still works.

With S3 storage there is no `blobs` folder to copy. Back up the bucket with your storage provider's tools, such as versioning or replication.

## Back up other installs

- **PostgreSQL:** use `pg_dump` against the database in `DATABASE_URL`, or your database provider's backups.
- **Disk storage:** copy the folder in `CILICA_STORAGE_DIR` (`./data/blobs` by default, relative to where the server runs).
- **Master key:** as above.

## Restore

A restore puts all three parts back, on the same machine or a new one.

1. Install the same version of the server that made the backup, or a newer one. Don't start it yet.
2. Set `CILICA_MASTER_KEY` to the key from your backup. Set `CILICA_PUBLIC_URL` to the same address as before: passkeys and the links in the app are tied to it.
3. Restore the database into an empty PostgreSQL database. For the Compose install, start only the database, then restore:
   ```bash
   docker compose up -d db
   ```
   ```bash
   docker compose exec -T db pg_restore -U cilica -d cilica --clean --if-exists < cilica-db.dump
   ```
4. Put the files back where `CILICA_STORAGE_DIR` points (the `blobs` volume in Compose), or point the server at the restored bucket. The server's user must be able to read and write them.
5. Start the server. If it is a newer version, it applies its migrations on start.
6. Open the dashboard's **System** page and check that the database answers and every service is healthy.
7. Open the app on one device and confirm it syncs.

### What people see after a restore

A restore takes the server back to the moment of the backup. People's devices still hold everything they had, because each device keeps its own copy of the notes. Anything that changed on the server after the backup, such as new accounts, plan changes, new shares or new devices, is gone from the server and has to be done again.

## Test your backups

A backup you have never restored is a guess. Restore one to a spare machine from time to time, start the server against it and sign in.

## Related

- [Master key](/docs/self-hosting/master-key/)
- [Upgrade the server](/docs/self-hosting/upgrade/)
- [Security model](/docs/self-hosting/security-model/)

<!-- CHECK: The example commands have not been run. Verify: `pg_dump -Fc` / `pg_restore --clean --if-exists` through `docker compose exec -T db` with the postgres:18 image; `docker compose cp server:/data/blobs` on the distroless image (and when no file has been uploaded yet, so /data/blobs doesn't exist). -->
<!-- CHECK: Restoring blobs into the volume: the image runs as distroless `nonroot` (uid 65532) and `docker cp` writes files as root, so restored files may not be writable by the server. The page only says "the server's user must be able to read and write them"; provide a tested command. Same open question as the fresh-volume permission risk in the inventory. -->
<!-- CHECK: Consistency of a live backup (dump Postgres first, then copy blobs) is UNVERIFIED in the inventory. The page only recommends stopping the server for an exact match and gives the two steps in dump-then-copy order without promising consistency. -->
<!-- CHECK: The recovery path after losing the master key is my reading of what losing the master key means (Better Auth's encrypted 2FA secrets become unreadable). Confirm the actual recovery path: can an account with unreadable 2FA still sign in, or must an admin use "Reset two-factor"? Admins themselves need a passkey or 2FA to open the dashboard. -->
<!-- CHECK: "What people see after a restore": how devices behave when the server's change numbers go backwards after a restore (do they re-push, or need to reconnect?) is not covered by the inventory. The paragraph stays general; confirm or expand. -->
<!-- CHECK: The dashboard's System page "Backups" note doesn't mention the master key; fix that copy. -->
<!-- CHECK: `CILICA_PUBLIC_URL` must stay the same after a restore for passkeys (rpID = public host): stated from the code; confirm wording "the links in the app are tied to it". -->
