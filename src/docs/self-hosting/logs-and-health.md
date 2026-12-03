---
title: "Logs and health"
description: "Read the Cilica server's logs, check its health, and know which background jobs run, what they delete and what grows without limit."
---

The server writes structured logs to standard output and answers two health endpoints. The dashboard's System and Activity pages show the same picture for people. This page also lists what the server cleans up by itself and what it keeps for ever, so you can plan disk space.

## Logs

The server writes one JSON object per line to standard output. It writes no log files: collect the output with your container runtime or service manager.

```json
{"time":"2026-12-01T09:30:00.000Z","level":"info","message":"listening","url":"http://0.0.0.0:8080/"}
```

Every line has `time`, `level` and `message`, then any fields for that event.

### Levels

`CILICA_LOG_LEVEL` sets the least severe level that is written. The default is `info`.

| Level | Use |
| --- | --- |
| `debug` | Everything. For finding a problem, not for everyday running. |
| `info` | Start-up, shutdown, migrations, housekeeping results. |
| `warn` | Things that need a person: the first-run setup link, a task runner that isn't working, a webhook delivery that gave up. |
| `error` | Failures. |

### What is redacted

Logs never contain content, keys, tokens or readable email addresses. Redaction happens before a line is written:

- A field whose name contains any of these words is replaced with `[redacted]`: `password`, `secret`, `token`, `authorization`, `cookie`, `apikey`, `api_key`, `key`, `signature`, `ciphertext`, `body`, `content`, `plaintext`, `wrap`, `seal`, `verifier`, `challenge`.
- A field whose name contains `email`, and any value that is an email address on its own, is replaced with a short fingerprint such as `email:3f9a1c0b7d`. The fingerprint is keyed from the master key, so someone reading the log can't confirm a guessed address by hashing it, but you can still follow one person across lines. After a master key rotation the same address gets a new fingerprint.
- Binary values are written as `[bytes]`.
- Errors keep their name and message only.

> **Warning:** The exception is development mode. With `NODE_ENV=development` and the `log` email transport, the server prints whole emails to the console, sign-in and reset links included. Never run a real server with `NODE_ENV=development`.

The server has no metrics endpoint and no tracing export. It sends no telemetry anywhere.

## Health endpoints

| Endpoint | Checks | Answers |
| --- | --- | --- |
| `GET /healthz` | That the process is up. Touches nothing else. | `200` with `{"ok":true}` |
| `GET /readyz` | That the primary database answers. | `200` with `{"ok":true}`, or `503` with `{"ok":false}` |

Use `/healthz` to decide whether to restart a process and `/readyz` to decide whether to send it traffic. Neither needs a key.

For containers without `curl`, the binary has a command that does the `/healthz` check itself:

```bash
cilica-server healthcheck
```

It calls `http://127.0.0.1:<CILICA_PORT>/healthz` and exits with `0` if the server answers within 3 seconds, `1` otherwise. The Docker image already uses it as its health check.

## In the dashboard

- **Home** shows a health chip for each service and a list of what needs attention.
- **System** shows the deployment and its details: version, public address, storage, this node's roles, whether there are several nodes, the read replica, uptime, and the database's state, round-trip time and migrations.
- **Activity**, tab **Jobs**, shows each background queue, the recurring schedules and failed jobs, which you can retry.
- **Services**, section **Remote tasks**, shows each task runner node's health and recent runs.

The same data is in the management API at `/overview`, `/system`, `/jobs/queues`, `/jobs/failed` and `/remote-tasks`. See [Management API](/docs/self-hosting/management-api/).

## Background jobs

Nodes with the `worker` role run these jobs on a schedule. Times are UTC.

| Job | Runs | What it does |
| --- | --- | --- |
| `housekeeping.relays` | Every 5 minutes | Deletes expired key relays, the 10-minute hand-offs used for passkey unlock. |
| `housekeeping.blobs` | Hourly, at 17 minutes past | Removes uploads that were started more than 24 hours ago and never finished. |
| `housekeeping.approvals` | Hourly, at 23 minutes past | Deletes device approval requests that expired more than a day ago. |
| `housekeeping.invites` | Hourly, at 29 minutes past | Closes share invites that passed their date. |
| `housekeeping.reseal` | Hourly, at 53 minutes past, and at start during a master key rotation | Seals any stored secret that isn't under the current master key again. |
| `housekeeping.usagePartitions` | Daily, at 03:41 | Creates the usage ledger's tables for the next 3 months. |

Nodes with the `tasks` role run one more:

| Job | Runs | What it does |
| --- | --- | --- |
| `remote-tasks.cleanup` | Hourly, at 37 minutes past | Deletes task results nobody collected, old run history and task runner nodes that have gone. |

Worker nodes also send email, deliver webhooks and erase deleted accounts as those jobs arrive. A job that fails every attempt appears under failed jobs on the Activity page, where you can retry it.

## Retention

What the server deletes by itself:

| Data | Kept for |
| --- | --- |
| Unfinished uploads | 24 hours |
| Key relays | 10 minutes |
| Device approval requests | 10 minutes to use, deleted a day after they expire |
| Share invites | `sharing.inviteDays` (default 14 days), then closed |
| Results of server-run tasks that no device collected | 30 days |
| Run history of server-run tasks | 90 days |
| Task runner node records | A day after the node was last seen |
| Idempotency keys of the management API | 24 hours |
| A deleted account's data | Queued for erasure the moment an admin deletes the account, and erased as soon as a worker picks the job up |

## What is never pruned by age

These tables grow with use. The server never trims them by age, so allow for them when you plan database storage.

| Table | Holds | Notes |
| --- | --- | --- |
| `audit_event` | The audit log | Append-only by design. The database refuses updates and deletes. |
| `usage_event` | One row per metered AI request, transcribed file or transcription stream | Split into one table per month. Old months are never dropped. An account's rows go when the account is deleted. |
| `webhook_delivery` | Every webhook delivery and its payload | Deleted only when you delete its endpoint. |
| `failed_job` | Jobs that used every attempt | Kept until someone retries them. |

No scheduled job removes expired sign-in sessions or old sign-in and verification links either.

On a small server these stay small. On a busy one, with many AI requests or busy webhooks, watch them. The server gives you no setting for trimming them.

People's notes also take space for as long as they keep them: files in storage, and in PostgreSQL each note's latest snapshot and the changes made since it. When a device stores a new snapshot of a note, the server deletes the changes that snapshot covers. A plan's `storageBytes` quota limits how much each account can store. See [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/).

## Related

- [Troubleshooting](/docs/self-hosting/troubleshooting/)
- [Scaling](/docs/self-hosting/scaling/)
- [Admin dashboard](/docs/self-hosting/admin-dashboard/)
- [Configuration](/docs/self-hosting/configuration/)
