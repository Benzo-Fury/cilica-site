---
title: "Add the web editor and the task runner"
description: "Give your Cilica server the web editor and the task runner from the app repository, and turn each on or off."
---

Two parts of a Cilica server come from the app's repository, not the server's: the web editor and the task runner. They use the same encryption and note code as the desktop app. A server runs without either.

## What each part enables

| Part | What it enables | Without it |
| --- | --- | --- |
| Web editor build | Cilica in the browser at `/app`. Opening shared links at `/shared/…`. Passkey unlock, through the page at `/unlock`. Starting over at `/start-over` for someone who lost every way in. | `/app` says the web editor isn't installed. Shared links cannot open in a browser, and the app does not offer passkey unlock. |
| Task runner | Remote scheduled tasks: a person's scheduled task runs on the server while their computers are off. | The server does not offer remote tasks. Scheduled tasks still run on people's own computers. |

The web editor build does more than its name says. Shared links, passkey unlock and starting over all need the build installed, even when the web editor itself is turned off.

## Folder layout

The task runner, and a web editor you build yourself, need a checkout of the [app repository](https://github.com/CilicaApp/client). The server's `compose.yaml` and the commands on this page expect it beside the server checkout, in a folder named `Cilica`. Run this in the folder that holds your server checkout:

```bash
git clone https://github.com/CilicaApp/client.git Cilica
```

Your folders then look like this:

```text
server/
Cilica/
```

`server/` is the folder `git clone https://github.com/CilicaApp/server.git` made. The paths below, such as `../Cilica`, are relative to it. If you keep the app checkout somewhere else, change those paths to match.

## Add the web editor

There are three ways to give the server a web editor build:

| Way | What you need | How it works |
| --- | --- | --- |
| The pinned release | Nothing extra | The server checkout names one release of the web editor in `web-editor.lock.json`. `bun run build` and the Docker image download that release and embed it. |
| Your own build, embedded | The app checkout and its build tools | You build the web editor and embed it in the binary or the image instead. |
| Your own build, from a folder | The app checkout and its build tools | The server serves a build from a folder on disk. |

### The pinned release

Each release of the app publishes the web editor as `cilica-web-<version>.tar.gz`. A server commit can pin one of them in `web-editor.lock.json`, with the archive's SHA-256. When that file is in your server checkout, building the server uses it with no extra steps:

- `bun run build` downloads the archive, refuses it unless the SHA-256 matches, and embeds it in `dist/cilica-server`.
- `docker compose build`, or `docker build .`, does the same inside the image.

The build prints which version it embedded, and the server logs it at start in the `web editor build` line.

If your checkout has no `web-editor.lock.json`, the build prints "No web editor build found: the binary won't serve /app." Use your own build instead, or pin a release yourself in the server checkout:

```bash
bun run web-editor:pin latest
```

Pinning checks the archive's GitHub build attestation, which needs the GitHub CLI (`gh`) installed and signed in. You can name a version instead of `latest`.

### Build it yourself

You need Bun, Rust with the `wasm32-unknown-unknown` target, and the exact `wasm-bindgen-cli` version that the app repository's `Cargo.lock` names.

1. Add the Rust target:
   ```bash
   rustup target add wasm32-unknown-unknown
   ```
2. In the app checkout, install the dependencies:
   ```bash
   bun install
   ```
3. Build the web editor:
   ```bash
   bun run build:web
   ```
   If `wasm-bindgen` is missing or the wrong version, the build stops and prints the exact `cargo install wasm-bindgen-cli --version … --locked` command to run. Run it, then build again.

The build lands in `Cilica/apps/desktop/dist-web`.

### Give your build to the server

| How you run the server | What to do |
| --- | --- |
| Docker | Pass the build as a build context named `web-editor`. |
| Single binary | Build the binary with `CILICA_WEB_EDITOR_BUILD` set to the folder. |
| Either, from a folder on disk | Set `CILICA_WEB_EDITOR_DIR` to the folder. |

**Docker.** In the server checkout, build the image with your build inside it:

```bash
docker build --build-context web-editor=../Cilica/apps/desktop/dist-web .
```

With Docker Compose, add the same context to the `server` service in `compose.yaml`, then rebuild:

```yaml
services:
  server:
    build:
      context: .
      additional_contexts:
        web-editor: ../Cilica/apps/desktop/dist-web
```

```bash
docker compose up -d --build
```

**Single binary.** In the server checkout:

```bash
CILICA_WEB_EDITOR_BUILD=../Cilica/apps/desktop/dist-web bun run build
```

The build script says how many files it embedded. You can also copy the folder to `web-editor/` in the server checkout and run `bun run build` with no variable. Either way, your build wins over the pinned release.

**A folder on disk.** Set `CILICA_WEB_EDITOR_DIR` to a folder that holds the build, the one with `index.html` in it, and restart the server. A folder set this way wins over a build inside the binary. This is also the way to use it in a development checkout: in the app repository, `bun run watch:web` rebuilds on every change.

```ini
CILICA_WEB_EDITOR_DIR=/srv/cilica/dist-web
```

### Turn it on or off

The web editor is on by default once a build is installed. Three things decide whether it opens for a person:

1. A build is installed.
2. The **Web editor** switch is on, in the dashboard under Services, section **Web editor**. The setting is `webEditor.enabled`.
3. The person's plan includes the `webEditor` feature. The default plan does.

To turn it off, switch **Web editor** off, or fix it in the environment:

```ini
CILICA_WEB_EDITOR=false
```

When it is off:

- `/app` says so instead of opening.
- Browsers already signed in stop working within 30 seconds. Desktop apps carry on.
- Shared links, passkey unlock and starting over keep working, because they depend on the build, not on this switch.

If the switch is on but no build is installed, the dashboard warns: "The web editor is on, but it isn't installed".

> **Note:** A setting fixed by an environment variable is locked in the dashboard. For on and off settings, the value must be exactly `true` or `false`.

## Add the task runner

The task runner is a separate program, `cilica-task-runner`. The server starts it once for each run, and it exits when the run is done. There is no published build of it: you build it from the app checkout.

Before you add it, read what it means for privacy. To run a task, the runner opens a key that the person's device handed over. That key opens the person's personal notes for the length of the run. The app says so when a person turns a task on. Whoever controls the server's machine, its master key and the runner could do the same. See [Security model](/docs/self-hosting/security-model/).

### Build it and give it to the server

| How you run the server | What to do |
| --- | --- |
| Docker | Pass the app checkout as a build context named `cilica-app`. The image build compiles the runner. |
| Single binary | Build the runner with `cargo` and put it beside `cilica-server`. |
| Development checkout | Build a debug runner and point `CILICA_TASK_RUNNER` at it. |

**Docker.** You do not need Rust on the host. In the server checkout, build the image with the app checkout as a context:

```bash
docker build --build-context cilica-app=../Cilica .
```

With Docker Compose, uncomment these two lines under the `server` service in `compose.yaml`, then rebuild:

```yaml
      additional_contexts:
        cilica-app: ../Cilica
```

```bash
docker compose up -d --build
```

To add the runner and your own web editor build with Compose, list both contexts:

```yaml
      additional_contexts:
        cilica-app: ../Cilica
        web-editor: ../Cilica/apps/desktop/dist-web
```

**Single binary.** You need Rust. In the app checkout:

```bash
cargo build --release -p cilica-runner
```

Copy `target/release/cilica-task-runner` into the same folder as `cilica-server`. The server finds it there without any setting. To keep it somewhere else, set `CILICA_TASK_RUNNER` to its path.

**Development checkout.** In the app checkout:

```bash
cargo build -p cilica-runner
```

Then, in the server's `.env`:

```ini
CILICA_TASK_RUNNER=../Cilica/target/debug/cilica-task-runner
```

### What else remote tasks need

Installing the runner is one of five conditions. The server offers remote tasks only when all of these hold:

1. The runner is installed, starts, and speaks the same job protocol as the server.
2. A model is on offer through the server. Add a provider and a model first: see [Providers](/docs/self-hosting/providers/).
3. Remote tasks are switched on. They are by default.
4. A node with the `tasks` role has reported a working runner in the last 3 minutes. A single server with the default roles is such a node.
5. The person's plan includes both the `remoteTasks` and `ai` features. The default plan does.

The runner makes its own key the first time the server starts with it. Nothing needs setting up by hand.

If the runner and the server don't match, the runner's health in the dashboard says so: "The task runner speaks job protocol …, and this server speaks …. Install a matching runner."

### Turn it on or off

In the dashboard, open Services, section **Remote tasks**. It shows the switch, how many runs each node does at once, the longest a run may take, the task runner's health and recent runs.

| Setting | Default | Environment override |
| --- | --- | --- |
| `remoteTasks.enabled` | `true` | `CILICA_REMOTE_TASKS` |
| `remoteTasks.concurrency`: runs at once on each node, 1 to 64 | `2` | `CILICA_REMOTE_TASKS_CONCURRENCY` |
| `remoteTasks.maxRunMinutes`: longest run in minutes, 1 to 60 | `10` | None |

To turn remote tasks off, switch them off there, or set:

```ini
CILICA_REMOTE_TASKS=false
```

The same page can give the task runner a new key. After that, every task waits until its owner allows it again from one of their devices.

### How runs behave

- Due runs start every minute, each with up to five minutes of random delay.
- Runs missed while the server was down are not made up.
- A run's use of models is metered to the task's owner, like their other requests.
- A result waits on the server, sealed for the owner, until one of their devices collects it. An uncollected result is dropped after 30 days.
- The server keeps run history for 90 days: when each run was due, started and finished, and its outcome. Never its content.
- When a person's plan stops including remote tasks, their tasks pause. They resume by themselves when the plan includes them again.

## Keep the parts up to date

- **The pinned web editor release** changes with the server. When you [upgrade](/docs/self-hosting/upgrade/) and rebuild the server, you get the release its new commit pins.
- **Your own web editor build and the task runner** don't update with the server. When you upgrade, pull the app checkout, rebuild the parts you use, then rebuild the image or binary with them.

## Related

- [Providers](/docs/self-hosting/providers/)
- [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/)
- [Security model](/docs/self-hosting/security-model/)
- [Web editor](/docs/using/web-editor/)
