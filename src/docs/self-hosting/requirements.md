---
title: "Requirements"
description: "What you need before you install a Cilica server, from a machine and PostgreSQL to a host name with TLS, email and storage."
---

This page lists what a Cilica server needs. Read it before you start the [quick start](/docs/self-hosting/quick-start/), so nothing stops you halfway.

## At a glance

| You need | Why |
| --- | --- |
| A machine that stays on | The server and its database run on it. |
| Docker, or Bun | To build the server. Nothing is published ready-made. |
| PostgreSQL | The only service the server requires. |
| A host name of its own, with TLS | Apps and browsers connect over `https`. |
| A reverse proxy | The server does not handle TLS itself. |
| An email provider | For verification, sign-in links, password resets and invites. |
| Somewhere to keep files | A folder on disk, or an S3-compatible bucket. |
| Outbound network access | To reach email, model and transcription providers. |

## A machine

Any machine that can run Docker, or that Bun can build for, and that stays on.

We have not load-tested the server, so this page gives no sizing figures. Start small and watch the System page in the dashboard.

## Docker or Bun

There are no published Docker images or binaries. You build the server from a checkout of the [server repository](https://github.com/CilicaApp/server), in one of two ways:

- **Docker.** The repository's `Dockerfile` builds the server inside the `oven/bun:1.4` image, so you do not need Bun on the host. See [Quick start with Docker Compose](/docs/self-hosting/quick-start/).
- **Bun.** `bun run build` produces one self-contained binary for the machine you build on. The machine that runs the binary does not need Bun. See [Run the single binary](/docs/self-hosting/single-binary/).

The repository does not state a minimum Bun version, and we have not tested older ones. The Docker build uses the `oven/bun:1.4` image. Use a Bun release from that line.

## PostgreSQL

PostgreSQL holds everything except the bytes of files: accounts, plans, the audit log, encrypted notes and the job queue. There is no separate message broker.

The repository does not state a minimum PostgreSQL version, and we have not tested older ones. The Compose file uses the `postgres:18` image. Use that version unless you have a reason not to.

With Docker Compose, the database comes with the server and you do not need to install anything. With the single binary, you provide a database and its address in `DATABASE_URL`.

## A host name, TLS and a reverse proxy

Give the server a host name of its own, such as `notes.example.com`. You set it as `CILICA_PUBLIC_URL`.

- **The address must be `https` in production.** The server refuses to start in production with an `http` public URL.
- **The server has no TLS of its own.** Put a reverse proxy such as Caddy or nginx in front of it. The proxy must pass WebSocket connections, large uploads and long-lived responses. See [Reverse proxy](/docs/self-hosting/reverse-proxy/).
- **Use a dedicated host name, not a sub-path.** Hosting under a path such as `https://example.com/cilica` is not supported. The server expects to own the whole host.
- **A server on your local network needs TLS too.** The app accepts plain `http` only for `localhost`, `127.0.0.1` and `::1`.
- **Passkeys are tied to the host name.** If you change the host name later, passkeys made for the old one stop working, both for signing in and for unlocking notes in the web editor. Pick the name before people start using the server.

The server listens on port `8080` by default.

## Email

The server sends email for address verification, sign-in links, password resets, share invites and the notice sent when someone clears their notes to start over. It can send through SMTP, Resend or Postmark.

A fresh server sends nothing: it only notes in its log that an email would have gone out. That is enough to create the owner and look around. For anyone else to use the server, you need a real transport. See [Email](/docs/self-hosting/email/).

## File storage

Files and large snapshots are stored encrypted, in one of two places:

- **Disk.** The default. A folder on the server's machine: `/data/blobs` in Docker, on the `blobs` volume, or `./data/blobs` beside the single binary unless you set `CILICA_STORAGE_DIR`.
- **An S3-compatible bucket.** Set `CILICA_STORAGE=s3` and `S3_BUCKET`, plus `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY` as your provider needs.

With a bucket, devices upload and download files straight from it, using short-lived links the server signs. The web editor downloads from the bucket inside the browser, so the bucket needs a CORS rule that allows `GET` requests from your server's public address, such as `https://notes.example.com`. Without it, files and images don't open in the web editor. The desktop app doesn't need the rule.

One server node works well with disk. More than one node needs a bucket, and Valkey. See [Scaling](/docs/self-hosting/scaling/) and [Configuration](/docs/self-hosting/configuration/).

## Outbound network

The server never contacts Cilica. It sends no telemetry and checks no licence server. It makes outbound connections only to the services you set up:

- your PostgreSQL database, and Valkey and an S3-compatible bucket if you use them
- your email provider, or SMTP server
- model providers and transcription providers, if you add any
- webhook receivers, if you add any

Providers on a private network, such as Ollama on the same machine, are allowed by default.

Building is different: a build fetches dependencies, and a build that embeds a pinned web editor release downloads it from the app repository's releases on GitHub.

## For the optional parts

The web editor and the task runner come from the [app repository](https://github.com/CilicaApp/client), not the server repository.

| Part | What you need |
| --- | --- |
| Web editor | Nothing more when the server repository pins a web editor release in `web-editor.lock.json`: the build downloads it and checks it. To build it yourself instead: a checkout of the app repository, Bun, Rust with the `wasm32-unknown-unknown` target, and the `wasm-bindgen-cli` version named in the app repository's `Cargo.lock`. |
| Task runner | A checkout of the app repository and Rust (`cargo`). In Docker, the image build compiles it for you from the checkout. |

Remote scheduled tasks also need a model provider set up on the server. See [Optional parts](/docs/self-hosting/optional-parts/).

## Choose how to install

:::cards
- [Quick start with Docker Compose](/docs/self-hosting/quick-start/) {art=server}: Build the server in Docker. The database comes with it.
- [Run the single binary](/docs/self-hosting/single-binary/) {art=plug}: Build one self-contained binary with Bun, and provide a database yourself.
:::

## Related

- [Quick start with Docker Compose](/docs/self-hosting/quick-start/)
- [Run the single binary](/docs/self-hosting/single-binary/)
- [Reverse proxy](/docs/self-hosting/reverse-proxy/)
- [Configuration](/docs/self-hosting/configuration/)
