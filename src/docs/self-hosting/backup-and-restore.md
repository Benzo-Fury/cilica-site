---
title: "Back up and restore"
description: "The three things to back up on a Cilica server, example commands for a Docker Compose install, and how to restore them."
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

What the server can no longer open, and what you do about each:

| Lost | What to do |
| --- | --- |
| AI and transcription provider keys | Enter each key again on **Services**. |
| The SMTP address and the email API key | Enter them again in Settings › Email, unless environment variables set them. |
| Webhook secrets | Rotate each endpoint's secret on **Developers** and give the new one to the receiver. |
| Signing secrets of API keys that require signed requests | Create new keys and revoke the old ones. |
| The task runner's identity | Give the runner a new key on **Services**, section **Remote tasks**. Every server-run task then waits until its owner allows it again. |
| Emails waiting to be sent | Nothing. They are gone; people ask for a new link. |
| People's two-factor secrets and backup codes | Reset two-factor for each person on **People**. They can set it up again in the app. |

Browsers are signed out too, because their session cookies are signed with a key derived from the master key. Desktop apps stay signed in.

Admins need to get into the dashboard to do any of this. An admin whose account has a passkey can still sign in with it, but one who relies on an authenticator app can't get past the code step. Make sure at least one owner has a passkey.

All of this is a lot of work. Back the key up.

## What a backup contains

For people's content, a backup holds ciphertext and metadata only. Notes, transcripts, attachments and shared notes are encrypted on people's devices, and nothing in a backup can open them, with or without the master key.

A backup does hold personal data in the clear: names, email addresses, device names, session records with IP addresses and user agents, who shares with whom, and the audit log. It also holds password hashes. Store and delete backups with the same care as the server itself.

## Back up a Docker Compose install

These commands are examples for the `compose.yaml` that ships with the server. Adapt the names, paths and schedule to your own setup, and test a restore before you rely on them.

1. Dump the database to a file on the host:
   ```bash
   docker compose exec -T db pg_dump -U cilica -Fc cilica > cilica-db.dump
   ```
2. Pack the file storage in the `blobs` volume into an archive on the host. The server's image has no shell, so this borrows its volume from a small helper container:
   ```bash
   docker run --rm --volumes-from "$(docker compose ps -aq server)" -v "$PWD":/backup alpine tar czf /backup/cilica-blobs.tar.gz -C /data blobs
   ```
3. Store `CILICA_MASTER_KEY` from `.env` in a separate, safe place. You only need to do this once, and again after each rotation.

While the server runs, it can replace or delete files between the two steps, so a live backup may lack a few files that the dump still mentions. For a copy where the database and the files match exactly, stop the server first so nothing changes in between, and start it again afterwards:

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
2. Set `CILICA_MASTER_KEY` to the key from your backup. Set `CILICA_PUBLIC_URL` to the same address as before: passkeys belong to its host name, and people's apps are connected to that address.
3. Restore the database into an empty PostgreSQL database. For the Compose install, start only the database, then restore:
   ```bash
   docker compose up -d db
   ```
   ```bash
   docker compose exec -T db pg_restore -U cilica -d cilica --clean --if-exists < cilica-db.dump
   ```
4. Put the files back where `CILICA_STORAGE_DIR` points, or point the server at the restored bucket. The user the server runs as must own them. For the Compose install, create the server's container without starting it, then unpack the archive into its volume and hand the files to the server's user (uid `65532` in the image):
   ```bash
   docker compose create server
   ```
   ```bash
   docker run --rm --volumes-from "$(docker compose ps -aq server)" -v "$PWD":/backup alpine sh -c 'tar xzf /backup/cilica-blobs.tar.gz -C /data && chown -R 65532:65532 /data/blobs'
   ```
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
