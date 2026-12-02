---
title: Upgrade the server
description: Move a self-hosted Cilica server to a newer version safely: back up, rebuild, restart and check that migrations applied.
---

Upgrading means building the newer version from your checkout and restarting. The server updates its database by itself when it starts. There is no way to go back to an older version afterwards, so take a backup first.

## Before you start

- **Back up.** Follow [Back up and restore](/docs/self-hosting/backup-and-restore/). Database changes are applied in one direction only. The only way back to the old version is to restore the backup you took before upgrading.
- **Read what changed** in the server repository between your version and the new one.
- **Rebuild the optional parts too.** If you installed the web editor or the task runner, they are built from the Cilica app repository. Update that checkout and rebuild them with the server. See [Optional parts](/docs/self-hosting/optional-parts/).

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

Migrations only add to the database and never take away something an older version needs, so old and new nodes can run side by side while you restart them one after another.

## There is no downgrade

The server has no down migrations. Once a newer version has migrated the database, an older version is not supported against it. To go back, restore the database and file storage from the backup you took before upgrading, then run the old version.

## App and server versions

The app and the server agree on a protocol version when the app connects. The server publishes the version it speaks and the oldest it accepts at `/.well-known/cilica`, and it accepts the current client protocol and the one before it. An app that is too old for the server, or a server that is too old for the app, is refused with a message saying which one to update.

Both versions are 1 today, so every app works with every server. When that changes, upgrade the server before people update their apps.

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

<!-- CHECK: "Read what changed in the server repository": there is no changelog or release process yet. Point at a changelog or releases page once one exists. -->
<!-- CHECK: `git pull` assumes the checkout is a git clone tracking the public repo (the repo has no remote today). Confirm the recommended way to fetch a new version, and whether versions are tagged. -->
<!-- CHECK: "An app that is too old … is refused with a message saying which one to update": the app raises AppTooOld / ServerTooOld (crates/sync/src/connection/client.rs); the exact on-screen wording isn't quoted. -->
<!-- CHECK: "When that changes, upgrade the server before people update their apps" is my reading of "the server accepts the current and previous client protocol"; confirm the intended order. -->
<!-- CHECK: Inventory note: before rotating the master key on an older install, upgrade and let the hourly re-seal run once. Covered on the master-key page; confirm whether it deserves a line here too. -->
<!-- CHECK: An edited migration (0008, link_report removed in place) exists in the working tree; if any server ran the committed 0008 this needs a new migration before publishing upgrade guidance. Internal. -->
