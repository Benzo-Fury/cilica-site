---
title: Configuration
description: Every environment variable the Cilica server reads at start-up, with defaults, and where to set them for each install path.
---

The server reads its start-up configuration from environment variables. Everything that can change while it runs (email, sign-up, sharing, providers) is a runtime setting instead, described in [Settings](/docs/self-hosting/settings/).

## Where the variables live

| Install path | Where to set them |
| --- | --- |
| Docker Compose | The `.env` file next to `compose.yaml`. Compose passes it to the server through `env_file`. `compose.yaml` builds `DATABASE_URL` itself from `POSTGRES_PASSWORD`, so you don't set `DATABASE_URL` in `.env`. |
| Single binary | The environment of the `cilica-server` process, for example the environment file of your service manager. |
| From source | The `.env` file in the checkout. Bun loads it when the server starts. |

> **Warning:** `.env.example` is written for local development. It sets `NODE_ENV=development` and `CILICA_LOG_LEVEL=debug`. On a real server, remove both lines or set `NODE_ENV=production`. In development mode the server doesn't insist on https, and with the `log` email transport it prints whole emails, sign-in links included, to the log.

## When the configuration is wrong

The server checks every variable once, at start. If anything is missing or invalid it prints a list of every problem and exits with code `78`, so you can fix them all in one go:

```text
The server's settings have problems:
  - CILICA_PUBLIC_URL: must use https in production
  - S3_BUCKET: required when CILICA_STORAGE is s3
```

Switches accept `true`, `1`, `yes`, `on`, `y` or `enabled` for on, and `false`, `0`, `no`, `off`, `n` or `disabled` for off.

## Core

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `CILICA_PUBLIC_URL` | none | Yes | The address people use to reach the server, for example `https://notes.example.com`. Links in emails, cookies, passkeys and the browser origin checks all come from it. Must use `https` in production. |
| `CILICA_MASTER_KEY` | none | Yes | 32 random bytes, base64-encoded. Protects the server's own secrets. Generate one with `cilica-server keygen`. See [Master key](/docs/self-hosting/master-key/). |
| `CILICA_MASTER_KEY_PREVIOUS` | unset | No | The old master key, set only while you rotate to a new one. |
| `NODE_ENV` | `production` | No | `production`, `development` or `test`. Anything but `production` turns on development conveniences and stops the https check. Leave it unset on a real server. |

## Network and proxies

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `CILICA_PORT` | `8080` | No | The port the server listens on (1 to 65535). |
| `CILICA_HOST` | `0.0.0.0` | No | The address the server binds to. The dashboard's own port, when set, binds to it too. |
| `CILICA_TRUSTED_PROXIES` | `0` | No, but set it behind a proxy | How many reverse proxies in front of the server add to `X-Forwarded-For`: `false` (none), `true` (one) or a number from 0 to 10. The client's address is read that many entries from the end of the header. |
| `CILICA_CLIENT_IP_HEADER` | unset | No | A header your proxy sets to the client's address itself, replacing any value the client sent (`cf-connecting-ip`, say). Takes precedence over `X-Forwarded-For`. |
| `CILICA_WEBHOOKS_ALLOW_PRIVATE` | `false` | No | Let webhook addresses point at private network addresses, and use plain `http` there. |
| `CILICA_PROVIDERS_ALLOW_PRIVATE` | `true` | No | Let AI and transcription providers be on this machine or a private network, such as a local Ollama. Set it to `false` if admins shouldn't be able to point the server at internal addresses. |

Rate limits, API key address allowlists and the audit log all use the client address, so set `CILICA_TRUSTED_PROXIES` or `CILICA_CLIENT_IP_HEADER` whenever a proxy sits in front. See [Reverse proxy](/docs/self-hosting/reverse-proxy/).

## Database

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `DATABASE_URL` | none | Yes | The PostgreSQL address, for example `postgres://cilica:password@db:5432/cilica`. |
| `DATABASE_REPLICA_URL` | unset | No | A read replica. The server sends reads that can be slightly out of date to it. |
| `DATABASE_POOL_SIZE` | `20` | No | Connections per pool (1 to 500). With a replica there are two pools. |
| `CILICA_MIGRATE_ON_START` | `true` | No | Apply database migrations when `serve` starts. Set it to `false` if you run `cilica-server migrate` as its own step. See [Upgrade](/docs/self-hosting/upgrade/). |
| `VALKEY_URL` | unset | No, but needed for more than one node | A Valkey or Redis-compatible address (`redis://` or `rediss://`). Carries live updates between nodes and holds the shared rate limits. See [Scaling](/docs/self-hosting/scaling/). |

## Storage

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `CILICA_STORAGE` | `disk` | No | Where encrypted files are kept: `disk` or `s3`. |
| `CILICA_STORAGE_DIR` | `./data/blobs` (`/data/blobs` in the Docker image) | No | The folder for `disk` storage. |
| `S3_BUCKET` | unset | Yes, when `CILICA_STORAGE` is `s3` | The bucket name. |
| `S3_ENDPOINT` | unset | No | The endpoint of an S3-compatible service. Leave it unset for Amazon S3. |
| `S3_REGION` | unset | No | The bucket's region. |
| `S3_ACCESS_KEY_ID` | unset | No | The access key. |
| `S3_SECRET_ACCESS_KEY` | unset | No | The secret key. |

## Admin dashboard

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `CILICA_ADMIN_ENABLED` | `true` | No | `false` removes the dashboard (`/admin`) and its API (`/api/admin`). The management API stays. |
| `CILICA_ADMIN_PORT` | unset | No | Serve the dashboard on its own port and remove it from the public port. Must differ from `CILICA_PORT`. |
| `CILICA_ADMIN_URL` | the public host on `CILICA_ADMIN_PORT` | No | The address admins open when the dashboard has its own port. Must be the public host or one of its subdomains, or passkeys won't work in the dashboard. |

See [Admin dashboard](/docs/self-hosting/admin-dashboard/).

## Roles and scaling

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `CILICA_ROLES` | `all` | No | What this process does: a comma-separated list of `api`, `realtime`, `worker` and `tasks`, or `all`. See [Scaling](/docs/self-hosting/scaling/). |

`VALKEY_URL` and `DATABASE_REPLICA_URL`, listed under Database, also matter once you run several nodes.

## Web editor

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `CILICA_WEB_EDITOR_DIR` | the build inside the binary, if there is one | No | A folder holding the web editor's build, served at `/app`. Wins over a build inside the binary. |

`CILICA_WEB_EDITOR_BUILD` is read only when you build the single binary, not when the server runs. It names the web editor build to put inside the binary (default `web-editor/`). See [Optional parts](/docs/self-hosting/optional-parts/).

## Task runner

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `CILICA_TASK_RUNNER` | `cilica-task-runner` next to the server binary | No | The path to the task runner, which runs people's scheduled tasks on the server. |
| `CILICA_RUNNER_API_URL` | `http://127.0.0.1:<CILICA_PORT>` | Yes, on a node with the `tasks` role and without `api` | Where task runner processes reach the server's API. Use an internal address of an `api` node, not the public one. |

## Logging

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `CILICA_LOG_LEVEL` | `info` | No | The least severe level to write: `debug`, `info`, `warn` or `error`. See [Logs and health](/docs/self-hosting/logs-and-health/). |

## Development

These are not for a running server. They are listed so you recognise them in `.env.example` and `compose.yaml`.

| Variable | Default | Required | Description |
| --- | --- | --- | --- |
| `NODE_ENV=development` | | No | Live page reload and, with the `log` email transport, emails printed to the console. Never use it on a real server. |
| `POSTGRES_PASSWORD` | none | Yes, for Docker Compose | Read by `compose.yaml`, not by the server. Sets the database's password and goes into the `DATABASE_URL` Compose gives the server. |
| `TEST_DATABASE_URL`, `TEST_VALKEY_URL` | | No | Used only by the server's test suite. |

## Runtime settings as environment variables

Most runtime settings can also be fixed by an environment variable, such as `CILICA_SIGNUP_POLICY` or `SMTP_URL`. Those are not checked at start. They are listed with the settings they fix in [Settings](/docs/self-hosting/settings/).

## Related

- [Settings](/docs/self-hosting/settings/)
- [Reverse proxy](/docs/self-hosting/reverse-proxy/)
- [Master key](/docs/self-hosting/master-key/)
- [Troubleshooting](/docs/self-hosting/troubleshooting/)

<!-- CHECK: Single binary: confirm whether the compiled `cilica-server` loads a `.env` file from its working directory (Bun's compiled executables usually do). The page only says "the environment of the process". -->
<!-- CHECK: `.env.example` ships NODE_ENV=development and CILICA_LOG_LEVEL=debug; the page warns about it. Consider fixing the example file so the Docker path is production by default. -->
<!-- CHECK: `CILICA_PROVIDERS_ALLOW_PRIVATE` description: wording "if admins shouldn't be able to point the server at internal addresses" is my summary of the code comment and the Cilica Cloud note; confirm the advice. -->
