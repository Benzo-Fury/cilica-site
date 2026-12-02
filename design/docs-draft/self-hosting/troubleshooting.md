---
title: Troubleshooting
description: Fix common problems on a self-hosted Cilica server, from a server that won't start to emails, passkeys, uploads and live updates.
---

Find your symptom below. Each has the likely cause and what to do. Start with the server's log and the dashboard's **System** page: between them they explain most problems.

## The server exits at start

### It prints "The server's settings have problems" and exits with code 78

**Cause:** an environment variable is missing or invalid. The server checks them all at start and lists every problem at once.

**Fix:** read the list. Each line names the variable and what is wrong with it. The common ones:

| Message | What to do |
| --- | --- |
| `CILICA_PUBLIC_URL: must use https in production` | Set `CILICA_PUBLIC_URL` to the `https` address people use, and put a reverse proxy with TLS in front of the server. The server only accepts a plain `http` public address outside production, which is for development on your own machine. See [Reverse proxy](/docs/self-hosting/reverse-proxy/). |
| `CILICA_MASTER_KEY: must be 32 random bytes, base64-encoded` | Generate a key with `cilica-server keygen` and paste the whole line. See [Master key](/docs/self-hosting/master-key/). |
| `S3_BUCKET: required when CILICA_STORAGE is s3` | Set `S3_BUCKET`, or set `CILICA_STORAGE=disk`. |
| `CILICA_ADMIN_PORT: must differ from CILICA_PORT` | Pick another port for the dashboard, or leave `CILICA_ADMIN_PORT` unset. |
| `CILICA_ADMIN_URL: must be on <host> or one of its subdomains` | Use the public host or a subdomain of it for the dashboard. |
| `CILICA_RUNNER_API_URL: required on a node that runs tasks without the api role` | Set it to the internal address of an `api` node. See [Scaling](/docs/self-hosting/scaling/). |

All variables are in [Configuration](/docs/self-hosting/configuration/).

### Docker Compose says "set POSTGRES_PASSWORD in .env"

**Cause:** `compose.yaml` needs `POSTGRES_PASSWORD` to create the database and to build the server's `DATABASE_URL`.

**Fix:** set `POSTGRES_PASSWORD` in `.env`, then run `docker compose up -d` again.

## The setup link was lost or has expired

**Cause:** a new server prints its setup link to the log once. The link works for 24 hours, and a restart inside that time doesn't print it again.

**Fix:** print a new setup code:

```bash
cilica-server setup-code
```

On Docker Compose:

```bash
docker compose run --rm server setup-code
```

Then open `/admin/setup?code=<the code>` on your server's address (or on the dashboard's address, if it has its own port). The new code replaces the old one.

If the command answers "This server already has an owner, so there's nothing to set up.", someone has already created the owner. Sign in at `/admin` as that person. See [First run](/docs/self-hosting/first-run/).

## The app says the address isn't a Cilica server

When you enter a server address, the app reads `/.well-known/cilica` from it. This message means the app reached something at that address, but didn't get a Cilica server's description back.

**Causes:**

- The address points at another site, or at a proxy that doesn't pass requests through to the server.
- The server is published under a path, such as `https://example.com/cilica`. The server expects to own the whole host name.

**Fix:**

1. From any computer, fetch the description yourself:
   ```bash
   curl https://notes.example.com/.well-known/cilica
   ```
   You should get JSON with the server's `name`, `version` and `features`.
2. If you get a `404` or a web page, fix the reverse proxy so every path on the host goes to the server. See [Reverse proxy](/docs/self-hosting/reverse-proxy/).
3. Give the server its own host name, such as `notes.example.com`. Hosting under a path isn't supported.

If the app can't reach the address at all, check DNS, your firewall and the TLS certificate. The app only accepts plain `http` for `localhost`, so a server on your local network needs TLS too.

## Sign-in emails never arrive

**Cause 1: email isn't set up.** A new server uses the `log` transport, which sends nothing. It only records that an email would have been sent.

**Fix:** in the dashboard, open **Settings**, section **Email**. Choose SMTP, Resend or Postmark, enter the credentials and set a From address your provider accepts. See [Email](/docs/self-hosting/email/).

**Cause 2: the provider refuses the message.** A missing or unverified From address is the usual reason.

**Fix:** open **Activity**, tab **Jobs**, and look at the failed jobs. Each shows its last error. Correct the setting, then retry the job.

**Cause 3: no node runs the `worker` role.** Email is sent by background jobs on worker nodes.

**Fix:** make sure at least one node has `worker` in `CILICA_ROLES` (the default, `all`, includes it).

Until email works, only the owner can sign in: accounts an admin creates get a sign-in link by email, and password sign-up needs the address verified by email.

## Passkeys fail

### Passkeys stopped working after the address changed

**Cause:** a passkey belongs to the host name in `CILICA_PUBLIC_URL`. A passkey made on `notes.example.com` doesn't work on `cilica.example.com`.

**Fix:** go back to the old host name. If the change is permanent, people sign in another way (password or emailed link) and add a new passkey.

### Passkeys don't work in the dashboard on its own port

**Cause:** the dashboard is being opened at an address that isn't on the same site as the public address, or at an address the server doesn't know about. For example, opening it by IP address.

**Fix:** open the dashboard at the public host on `CILICA_ADMIN_PORT`, or set `CILICA_ADMIN_URL` to the address you use. It must be the public host or one of its subdomains. If saving changes in the dashboard fails with "This request didn't come from the dashboard. Reload the dashboard and try again.", the cause and fix are the same.

## Uploads fail behind nginx

**Cause:** with disk storage, the app uploads files and large pushes through the server, in requests of up to 512 MiB. nginx refuses request bodies over 1 MiB by default and answers `413`.

**Fix:** raise the limit in the server block that proxies to Cilica, then reload nginx:

```nginx
client_max_body_size 512m;
```

Other proxies have similar limits. With S3 storage, files go straight to the bucket, but sync pushes of up to 80 MiB still pass through the proxy.

If uploads are refused with `507` and the code `storage_full`, the cause is different: the account has reached its plan's storage quota. See [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/).

## Live updates don't arrive

Edits still sync, but other devices only see them after a delay, and presence in shared notes is missing.

**Cause 1: the proxy doesn't pass WebSocket connections.** Live updates use a WebSocket at `/api/v1/realtime`. Streaming cloud transcription uses one at `/api/v1/transcribe/stream`.

**Fix:** let your proxy upgrade connections on those paths. In nginx:

```nginx
proxy_http_version 1.1;
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection "upgrade";
```

Also make sure the proxy doesn't close quiet connections early. The server itself closes a live connection after 120 seconds without traffic, so a proxy timeout below that cuts connections first.

**Cause 2: several nodes without Valkey.** Without `VALKEY_URL`, a node can only tell the devices connected to it. Devices on other nodes hear nothing until their next sync.

**Fix:** set `VALKEY_URL` on every node. See [Scaling](/docs/self-hosting/scaling/).

**Cause 3: no node runs the `realtime` role,** or the load balancer sends the WebSocket paths to nodes without it.

**Fix:** check `CILICA_ROLES` on the nodes that receive those paths.

## /app says the web editor isn't available

### "…but the server doesn't have it installed"

**Cause:** the web editor is turned on, but the server has no web editor build to serve. The build is made in the Cilica app repository and isn't part of the server by default.

**Fix:** build the web editor and give it to the server: with `CILICA_WEB_EDITOR_DIR`, inside the single binary, or in the Docker image. See [Optional parts](/docs/self-hosting/optional-parts/).

### "…has the web editor turned off"

**Fix:** turn it on in the dashboard on **Services**, section **Web editor**. If the switch is locked, `CILICA_WEB_EDITOR` is set in the environment: change it there.

### "Your plan doesn't include the web editor"

**Fix:** give the account a plan with the web editor on **People** or **Plans**.

## Remote tasks aren't offered

The app only offers to run a task on the server when the server says it can. All of these must be true:

| Requirement | Where to check |
| --- | --- |
| Remote tasks are turned on. | **Services**, section **Remote tasks**. |
| The task runner is installed and working on a node with the `tasks` role. | **Services**, section **Remote tasks**, task runner health. The server looks for `cilica-task-runner` next to its own binary, or at `CILICA_TASK_RUNNER`. |
| A task runner node has reported in during the last 3 minutes. | The same place. |
| An AI provider with at least one model is set up. | **Services**, AI providers and models. |
| The person's plan includes both remote tasks and AI. | **People**, the account's plan. |

If the runner's health says it speaks a different job protocol from the server, the runner and the server were built from versions that don't match. Rebuild the runner from the app version that goes with your server. See [Optional parts](/docs/self-hosting/optional-parts/).

## People get "too many requests" (429) behind a proxy

**Cause:** the server limits requests per client address. Behind a reverse proxy, unless you tell it otherwise, every request seems to come from the proxy's address, so everyone shares one limit. Sign-in allows 10 attempts a minute per address, which a small team can reach together.

**Fix:** tell the server how to find the real client address, then restart it.

- If your proxy adds to `X-Forwarded-For`, set `CILICA_TRUSTED_PROXIES=true` for one proxy, or the number of proxies in the chain.
- If your proxy sets a header to the client's address itself, such as Cloudflare's `CF-Connecting-IP`, set `CILICA_CLIENT_IP_HEADER=cf-connecting-ip`.

Check the result on **People**: an account's sessions should show the person's own address, not the proxy's. The same setting decides the addresses in the audit log and in API key allowlists.

The limits themselves are fixed. A `429` answer carries a `Retry-After` header saying how long to wait.

## The System page says "N not applied"

**Cause:** the server is running, but database migrations from this version haven't been applied. This happens when `CILICA_MIGRATE_ON_START=false` and the migrate step wasn't run after an upgrade.

**Fix:** run the migrations, then reload the System page:

```bash
cilica-server migrate
```

On Docker Compose:

```bash
docker compose run --rm server migrate
```

Or set `CILICA_MIGRATE_ON_START=true` (the default) and restart. See [Upgrade the server](/docs/self-hosting/upgrade/).

## Report a problem

If none of this helps, open an issue in the server's repository: [github.com/Benzo-Fury/cilica-server/issues](https://github.com/Benzo-Fury/cilica-server/issues).

Include the server version from the **System** page, how you installed it (Docker Compose, single binary or source), and the log lines around the problem. Logs are redacted, but read them before you post, and never include your `.env` file or `CILICA_MASTER_KEY`.

For problems in the app itself, see [Troubleshooting](/docs/using/troubleshooting/) in the app's documentation.

## Related

- [Configuration](/docs/self-hosting/configuration/)
- [Reverse proxy](/docs/self-hosting/reverse-proxy/)
- [Logs and health](/docs/self-hosting/logs-and-health/)
- [Optional parts](/docs/self-hosting/optional-parts/)

<!-- CHECK: "The app says the address isn't a Cilica server": the exact message the app shows isn't quoted (the code path is `not_a_server` in crates/sync/src/connection/client.rs; the check step label is "Checking it's a Cilica server"). Add the exact wording. -->
<!-- CHECK: Sub-path hosting is "unsupported (UNVERIFIED)" in the inventory; the page says "isn't supported". Confirm. -->
<!-- CHECK: Sign-in emails, cause 2: that a refused email ends up under failed jobs with a readable last error, and that retrying it sends it, is inferred from the queue and Jobs tab; confirm. Also confirm the effective default From address (`<server.name> <no-reply@localhost>`). -->
<!-- CHECK: "Passkeys stopped working after the address changed" follows from rpID = public host name (src/auth/auth.ts); the recovery advice (sign in another way, add a new passkey) is standard WebAuthn behaviour, not tested here. Passkeys that unlock notes would also be affected; say so if confirmed. -->
<!-- CHECK: Dashboard passkeys on its own port: opening the dashboard at an origin other than the configured admin origin is assumed to fail passkey and origin checks; confirm the symptom an admin sees. -->
<!-- CHECK: nginx: `413` and the 1 MiB default are nginx behaviour, not from the server code; `client_max_body_size 512m` matches the server's 512 MiB maximum. The reverse-proxy page (other writer) should carry the same values; keep them in step. -->
<!-- CHECK: "the app uploads files and large pushes through the server" with disk storage (`/blob-data/…`), and "sync pushes of up to 80 MiB" from the inventory limits. -->
<!-- CHECK: WebSocket nginx snippet is standard nginx configuration, not taken from the repo; no proxy timeout value is recommended because none is documented. -->
<!-- CHECK: Live updates, cause 3 (no realtime role / mis-routed paths) is derived from src/main.ts; confirm what the app shows. -->
<!-- CHECK: "Your plan doesn't include the web editor" fix: where exactly an admin changes one account's plan (People account card) vs the plan's features (Plans). -->
<!-- CHECK: Remote tasks table: `offered()` also requires an active runner key (made on the runner's first start); folded into "installed and working". Confirm where the dashboard shows each condition. -->
<!-- CHECK: 429 section: "10 attempts a minute per address" is Better Auth's `/sign-in/*` limit from the inventory; "restart it" assumes config is only read at start (true for src/config.ts). "Check the result on People: an account's sessions should show the person's own address" assumes the sessions list shows IP addresses in the dashboard. -->
<!-- CHECK: Docker Compose error text "set POSTGRES_PASSWORD in .env" comes from the `${POSTGRES_PASSWORD:?…}` in compose.yaml; exact Compose output wording varies. -->
<!-- CHECK: Not included for lack of a grounded fix: uploads failing on a fresh Docker volume because the nonroot user can't create /data/blobs (UNVERIFIED risk); usage_event default-partition failure; Ollama at localhost inside Docker (belongs on the providers page). -->
<!-- CHECK: The issues URL assumes issues are enabled on https://github.com/Benzo-Fury/cilica-server. -->
