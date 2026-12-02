---
title: Logs and health
description: Read the Cilica server's logs, check its health, and know which background jobs run, what they delete and what grows without limit.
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

Logs never contain content, keys, tokens or readable email addresses. Redaction works by field name, before a line is written:

- A field whose name contains any of these words is replaced with `[redacted]`: `password`, `secret`, `token`, `authorization`, `cookie`, `apikey`, `api_key`, `key`, `signature`, `ciphertext`, `body`, `content`, `plaintext`, `wrap`, `seal`, `verifier`, `challenge`.
- A field that holds an email address is replaced with a short fingerprint. The fingerprint is keyed from the master key, so someone reading the log can't confirm a guessed address by hashing it, but you can still follow one person across lines.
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
| A deleted account's data | Erased by a background job soon after an admin deletes the account |

## What is never pruned

These tables only grow. Nothing in the server deletes from them, so allow for them when you plan database storage.

| Table | Holds | Notes |
| --- | --- | --- |
| `audit_event` | The audit log | Append-only by design. The database refuses updates and deletes. |
| `usage_event` | One row per metered AI request or transcription stream | Split into one table per month. Old months are never dropped. |
| `webhook_delivery` | Every webhook delivery and its payload | Deleted only when you delete its endpoint. |
| `failed_job` | Jobs that used every attempt | Kept until someone retries them. |

On a small server these stay small. On a busy one, with many AI requests or busy webhooks, watch them. The server gives you no setting for trimming them.

People's notes also take space for as long as they keep them: the note history in PostgreSQL and files in storage. A plan's `storageBytes` quota limits how much each account can store. See [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/).

## Related

- [Troubleshooting](/docs/self-hosting/troubleshooting/)
- [Scaling](/docs/self-hosting/scaling/)
- [Admin dashboard](/docs/self-hosting/admin-dashboard/)
- [Configuration](/docs/self-hosting/configuration/)

<!-- CHECK: The example log line's fields (`url`) are taken from `logger.info("listening", { url })`; note that a field named `url` is not redacted. Fine, but confirm the sample. -->
<!-- CHECK: Level table examples ("housekeeping results" at info, setup link at warn, runner problems at warn, webhook gave up at warn) come from the calls I read; the "error" row is generic. -->
<!-- CHECK: "but you can still follow one person across lines" assumes the fingerprint is stable for a given address under one master key (it is an HMAC); confirm you want to say this. -->
<!-- CHECK: Better Auth's own expired sessions and verification rows: whether they are ever pruned is UNVERIFIED, so they are left out of both tables. -->
<!-- CHECK: `usage_event` "one row per metered AI request or transcription stream" is my description of the ledger; confirm granularity. -->
<!-- CHECK: If rows for a month land in the default `usage_event` partition before its partition exists, partition creation fails and is logged for an operator to fix. Not on the page because there is no documented fix; add one to troubleshooting once there is. -->
<!-- CHECK: Whether an operator may safely delete old rows from `usage_event`, `webhook_delivery` or `failed_job` by hand (the page says only that there is no setting). `audit_event` can't be deleted from because of the trigger. -->
<!-- CHECK: "A deleted account's data: erased by a background job soon after" has no stated time bound; the purge is queued at once. -->
<!-- CHECK: "No metrics endpoint and no tracing export" is stated plainly (the plan promised OpenTelemetry; not implemented). Decide whether to publish. -->
<!-- CHECK: "note history in PostgreSQL" refers to the append-only update logs and snapshots; confirm whether old updates are compacted after a snapshot. -->
