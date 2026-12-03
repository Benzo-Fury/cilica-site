---
title: "Upgrade the server"
description: "Move a self-hosted Cilica server to a newer version safely: back up, rebuild, restart and check that migrations applied."
---

Upgrading means building the newer version from your checkout and restarting. The server updates its database by itself when it starts. There is no way to go back to an older version afterwards, so take a backup first.

## Before you start

- **Back up.** Follow [Back up and restore](/docs/self-hosting/backup-and-restore/). Database changes are applied in one direction only. The only way back to the old version is to restore the backup you took before upgrading.
- **Read what changed** in the [server repository](https://github.com/CilicaApp/server) between your version and the new one.
- **Rebuild the optional parts too.** A web editor pinned in the server repository comes with the new version by itself. If you built the web editor yourself, or installed the task runner, update your checkout of the Cilica app repository and rebuild them with the server. See [Optional parts](/docs/self-hosting/optional-parts/).
- **Re-seal before rotating the master key.** If you also plan to rotate the master key, upgrade first and let the server run for at least an hour, so its hourly re-seal job moves older sign-in values onto the current format. See [Master key](/docs/self-hosting/master-key/).

## Upgrade a Docker Compose install

1. Back up the database, the file storage and the master key.
2. Update your checkout of the server to the new version:
   ```bash
   git pull
   ```
3. Rebuild the image and restart:
   ```bash
   docker compose up -d --build
   ```
4. Watch the log until the server is listening:
   ```bash
   docker compose logs -f server
   ```

The line `database migrations are up to date` means the database is ready.

## Upgrade a single binary

1. Back up the database, the file storage and the master key.
2. Update your checkout to the new version, then build:
   ```bash
   git pull
   bun install
   bun run build
   ```
3. Stop the server.
4. Replace the old `cilica-server` with the new `dist/cilica-server`.
5. Start the server again.

## How migrations run

By default (`CILICA_MIGRATE_ON_START=true`), `cilica-server serve` applies any pending database migrations before it starts listening. It takes a lock in PostgreSQL first, so when several nodes start together exactly one migrates and the others wait, then find nothing to do. All pending migrations are applied in one transaction: either they all apply or none do.

If you would rather run migrations as their own step, for example in a deploy pipeline:

1. Set `CILICA_MIGRATE_ON_START=false` on every node.
2. Run the migration once with the new version, using the same environment as the server:
   ```bash
   cilica-server migrate
   ```
   On Docker Compose:
   ```bash
   docker compose run --rm server migrate
   ```
3. Start or restart the nodes.

Most migrations only add to the database, but some remove what the new version no longer uses. An older version isn't guaranteed to keep working once the database is migrated, so with several nodes, replace them all in one go rather than over a long period.

## There is no downgrade

The server has no down migrations. Once a newer version has migrated the database, an older version is not supported against it. To go back, restore the database and file storage from the backup you took before upgrading, then run the old version.

## App and server versions

The app and the server agree on a protocol version when the app connects. The server publishes the version it speaks and the oldest it accepts at `/.well-known/cilica`, and it accepts the current client protocol and the one before it. An app that is too old for the server says "This server needs a newer version of Cilica. Update Cilica, then try again." A server that is too old for the app makes the app say "This server is too old for this version of Cilica. Ask whoever runs it to update it."

Both versions are 1 today, so every app works with every server. When that changes, upgrade the server before people update their apps: a newer server still accepts the previous app, but a newer app refuses an older server.

## After the upgrade

Open the dashboard's **System** page and check:

- **Version** shows the new version.
- **Migrations** reads "All N applied". If it reads "N not applied", the migrations haven't run: see [Troubleshooting](/docs/self-hosting/troubleshooting/).
- Every service on the deployment picture is healthy.

Then open the app on one device and confirm a change syncs.

## Related

- [Back up and restore](/docs/self-hosting/backup-and-restore/)
- [Logs and health](/docs/self-hosting/logs-and-health/)
- [Scaling](/docs/self-hosting/scaling/)
- [Troubleshooting](/docs/self-hosting/troubleshooting/)
