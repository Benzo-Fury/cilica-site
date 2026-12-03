---
title: "Quick start with Docker Compose"
description: "Go from a fresh checkout to a running Cilica server and its database with Docker Compose."
---

This page takes you from nothing to a running server with its own PostgreSQL database, using the Compose file in the server repository. It builds the server from source, because there are no published images.

## Before you start

You need Docker with Compose, Git, and a host name for the server such as `notes.example.com`. See [Requirements](/docs/self-hosting/requirements/) for the full list.

## Start the server

1. Clone the server repository and go into it.

   ```bash
   git clone https://github.com/CilicaApp/server.git
   cd server
   ```

2. Copy the example environment file.

   ```bash
   cp .env.example .env
   ```

3. Open `.env` and set these three values.

   ```ini
   CILICA_PUBLIC_URL=https://notes.example.com
   CILICA_LOG_LEVEL=info
   POSTGRES_PASSWORD=choose-a-long-random-password
   ```

   - `CILICA_PUBLIC_URL` is the address people will use. It must start with `https://`, or the server won't start. Use a host name of its own, not a path under another site.
   - `CILICA_LOG_LEVEL=info` replaces the example file's `debug`, which is meant for development.
   - `POSTGRES_PASSWORD` becomes part of the database address, so use letters and numbers only.
   - Leave `NODE_ENV` and `DATABASE_URL` as they are. The Compose file always runs the server in production, whatever `.env` says, and sets the real database address itself.

4. Make a master key. The first run of this command builds the image, which takes a while. It also starts the database container.

   ```bash
   docker compose run --rm server keygen
   ```

5. Paste the line it prints into `.env` as `CILICA_MASTER_KEY`.

   ```ini
   CILICA_MASTER_KEY=the-line-keygen-printed
   ```

6. Start the server and the database.

   ```bash
   docker compose up -d
   ```

7. Read the server's log to find the setup link.

   ```bash
   docker compose logs server
   ```

   Look for a warning that says "this server has no owner yet; open the dashboard and use this setup code". Its `setupUrl` value is a one-time link for creating the owner account. It works for 24 hours. Keep it for the [first run](/docs/self-hosting/first-run/).

> **Warning:** Keep `CILICA_MASTER_KEY` safe and back it up somewhere other than the database backup. It protects the server's own secrets, such as provider keys and email credentials. If you lose it, the server can no longer read them and everyone has to sign in again. Your notes are not affected, because their keys live on people's devices. See [Master key](/docs/self-hosting/master-key/).

## What is running now

| Service | What it is | Where its data lives |
| --- | --- | --- |
| `server` | The Cilica server, listening on `127.0.0.1:8080` | The `blobs` volume, mounted at `/data` |
| `db` | PostgreSQL, from the `postgres:18` image | The `database` volume |

The server applies its database migrations each time it starts. Both services restart by themselves unless you stop them. When you stop the server, it finishes work in progress before it exits. Keep the `stop_grace_period` in `compose.yaml` so Docker gives it time to do that: Docker's own default is 10 seconds.

The server is published only on `127.0.0.1`, so nothing outside the machine can reach it yet. That is on purpose: it has no TLS of its own.

The web editor and remote scheduled tasks are optional parts with their own steps. See [Optional parts](/docs/self-hosting/optional-parts/).

## Next steps

1. Put a reverse proxy with TLS in front of port 8080.
2. Add `CILICA_TRUSTED_PROXIES=true` to `.env`, so the server reads each client's real address from the proxy, then apply it.

   ```bash
   docker compose up -d
   ```

3. Open the setup link and create the owner.

:::cards
- [Reverse proxy](/docs/self-hosting/reverse-proxy/) {art=lock}: The server has no TLS of its own, so a proxy goes in front of it.
- [First run](/docs/self-hosting/first-run/) {art=key}: Use the setup link to create the owner account.
:::

## If something goes wrong

- **The server exits straight away.** Run `docker compose logs server`. A configuration problem prints a list of every setting that is wrong, and what each one needs.
- **Compose says "set POSTGRES_PASSWORD in .env".** The password is empty. Set it in `.env` and run the command again.
- **You lost the setup link, or it expired.** Print a new setup code, then open `/admin/setup` on your server and enter it.

  ```bash
  docker compose run --rm server setup-code
  ```

## Related

- [Reverse proxy](/docs/self-hosting/reverse-proxy/)
- [First run](/docs/self-hosting/first-run/)
- [Optional parts](/docs/self-hosting/optional-parts/)
- [Backup and restore](/docs/self-hosting/backup-and-restore/)
