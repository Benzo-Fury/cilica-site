---
title: Run the single binary
description: Build the Cilica server into one self-contained binary with Bun and run it with environment variables, without Docker.
---

The server builds into one self-contained file, `cilica-server`, with the database migrations, account pages and dashboard inside it. It needs only PostgreSQL to run.

Use this page if you do not want Docker. Otherwise the [quick start](/docs/self-hosting/quick-start/) is shorter.

## Build it

You need [Bun](https://bun.sh) and Git on the machine you build on. The binary is built for that machine's platform, so build on the same kind of system you will run it on.

1. Clone the server repository and go into it.

   ```bash
   git clone https://github.com/Benzo-Fury/cilica-server.git
   cd cilica-server
   ```

2. Install the dependencies.

   ```bash
   bun install
   ```

3. Build the binary.

   ```bash
   bun run build
   ```

The result is `dist/cilica-server`. The machine that runs it does not need Bun.

To include the web editor in the binary, or to add the task runner, see [Optional parts](/docs/self-hosting/optional-parts/).

## Run it

The server reads its start-up settings from environment variables. Three are required.

| Variable | What to set |
| --- | --- |
| `CILICA_PUBLIC_URL` | The address people use, such as `https://notes.example.com`. Must be `https` in production. |
| `CILICA_MASTER_KEY` | The output of `cilica-server keygen`. |
| `DATABASE_URL` | Your PostgreSQL database, such as `postgres://cilica:password@localhost:5432/cilica`. |

`NODE_ENV` defaults to `production`, so leave it unset. The full list is in [Configuration](/docs/self-hosting/configuration/).

1. Create an empty PostgreSQL database and a user that owns it.
2. Make a master key and keep the line it prints.

   ```bash
   ./dist/cilica-server keygen
   ```

3. Set the variables, then start the server.

   ```bash
   export CILICA_PUBLIC_URL=https://notes.example.com
   export CILICA_MASTER_KEY=the-line-keygen-printed
   export DATABASE_URL=postgres://cilica:password@localhost:5432/cilica
   ./dist/cilica-server serve
   ```

The server applies its database migrations, then listens on port `8080`. On its first start it logs a warning with a `setupUrl` for creating the owner account. Continue with [Reverse proxy](/docs/self-hosting/reverse-proxy/), then [First run](/docs/self-hosting/first-run/).

> **Warning:** Keep `CILICA_MASTER_KEY` safe and back it up apart from the database. It protects the server's own secrets, such as provider keys and email credentials. Without it the server cannot read them. See [Master key](/docs/self-hosting/master-key/).

### Settings worth changing on a real server

| Variable | Default | Why change it |
| --- | --- | --- |
| `CILICA_HOST` | `0.0.0.0` | Set `127.0.0.1` when the reverse proxy runs on the same machine, so only the proxy can reach the server. |
| `CILICA_STORAGE_DIR` | `./data/blobs` | The default is relative to the folder the server starts in. Set a fixed path such as `/var/lib/cilica/blobs`. |
| `CILICA_TRUSTED_PROXIES` | `0` | Set `true` behind one reverse proxy, so the server sees each client's real address. |

## Commands

Run each as `cilica-server <command>`. With no command, the server runs `serve`.

| Command | What it does |
| --- | --- |
| `serve` | Runs the server. Applies database migrations first, unless `CILICA_MIGRATE_ON_START=false`. |
| `migrate` | Applies database migrations and exits. |
| `keygen` | Prints a new random master key: 32 random bytes in base64. |
| `healthcheck` | Checks that the server on this machine answers at `http://127.0.0.1:$CILICA_PORT/healthz` within 3 seconds. Made for container health checks. |
| `setup-code` | Prints a new first-run setup code. Only while the server has no owner. |

`serve`, `migrate` and `setup-code` need the same environment variables as the running server, because they connect to the database. `keygen` and `healthcheck` do not.

### Exit codes

| Code | Meaning |
| --- | --- |
| `0` | The command finished, or the server stopped cleanly after `SIGTERM` or `SIGINT`. For `healthcheck`: the server answered. |
| `1` | For `healthcheck`: the server did not answer in time. |
| `2` | Unknown command. |
| `78` | A configuration problem. The server prints every setting that is wrong before it exits, so you can fix them in one go. |

When the server gets `SIGTERM`, it finishes work in progress before it exits. Give it time to stop.

## Example systemd unit

This is an example to adapt, not a tested unit. Change the paths, user and service names to match your system.

Put the environment variables in a file that only root and the service can read, because it holds the master key and the database password.

```ini
# /etc/cilica/server.env
CILICA_PUBLIC_URL=https://notes.example.com
CILICA_MASTER_KEY=the-line-keygen-printed
DATABASE_URL=postgres://cilica:password@localhost:5432/cilica
CILICA_HOST=127.0.0.1
CILICA_STORAGE_DIR=/var/lib/cilica/blobs
CILICA_TRUSTED_PROXIES=true
```

```ini
# /etc/systemd/system/cilica-server.service
[Unit]
Description=Cilica server
After=network-online.target postgresql.service
Wants=network-online.target

[Service]
User=cilica
Group=cilica
WorkingDirectory=/var/lib/cilica
EnvironmentFile=/etc/cilica/server.env
ExecStart=/usr/local/bin/cilica-server serve
Restart=on-failure
RestartPreventExitStatus=78
TimeoutStopSec=45

[Install]
WantedBy=multi-user.target
```

Notes on the example:

- It assumes you copied `dist/cilica-server` to `/usr/local/bin/cilica-server`, and that a `cilica` user owns `/var/lib/cilica`.
- `RestartPreventExitStatus=78` stops systemd restarting a server that cannot start because of a configuration problem.
- `TimeoutStopSec=45` gives the server time to finish work in progress when it stops.

Then load and start it.

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now cilica-server
sudo journalctl -u cilica-server
```

The setup link is in the journal output.

## Related

- [Reverse proxy](/docs/self-hosting/reverse-proxy/)
- [First run](/docs/self-hosting/first-run/)
- [Configuration](/docs/self-hosting/configuration/)
- [Upgrade](/docs/self-hosting/upgrade/)

<!-- CHECK: the systemd unit and environment file are untested examples. Run them on a clean machine before publishing. -->
<!-- CHECK: no minimum Bun version is stated because none is verified. The Docker build uses oven/bun:1.4. -->
<!-- CHECK: the clone URL assumes the server repo is public at github.com/Benzo-Fury/cilica-server. -->
<!-- CHECK: whether the compiled binary also loads a `.env` file from its working folder is not confirmed, so the page uses exported variables and systemd's EnvironmentFile only. -->
<!-- CHECK: "`setup-code` needs the same environment variables" and "`keygen` and `healthcheck` do not" are read from src/main.ts (healthcheck reads only CILICA_PORT). Confirm by running. -->
<!-- CHECK: TimeoutStopSec=45 is chosen from the 30 seconds jobs get on shutdown (inventory section 10). Confirm the figure is enough. -->
<!-- CHECK: cross-compiling is not documented in the repo, so the page says to build on the same kind of system. -->
