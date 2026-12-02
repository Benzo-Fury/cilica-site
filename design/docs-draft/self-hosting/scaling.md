---
title: Scaling
description: Run a Cilica server on one node or several: when you need Valkey and S3, how to split node roles, and how nodes shut down.
---

One `cilica-server` process with PostgreSQL is a complete server, and that is the right setup for most self-hosters. This page is for when you want more than one node, for capacity or so a restart doesn't interrupt anyone.

## One node

By default a process runs every role (`CILICA_ROLES=all`), keeps files on its own disk and needs nothing but PostgreSQL. There is no message broker: the background job queue lives in PostgreSQL too.

Stay on one node until you have a reason to leave it. One node has fewer parts to run, back up and upgrade.

## Several nodes

Two things must be shared before a second node can join:

| Need | Why | How |
| --- | --- | --- |
| Valkey | Live updates have to reach devices connected to other nodes, and each rate limit has to count once across all nodes, sign-in limits included. | Set `VALKEY_URL` on every node. Any Redis-compatible server works. |
| S3 storage | Disk storage belongs to one machine. A file uploaded to one node would be missing on the others. | Set `CILICA_STORAGE=s3` and the `S3_*` variables on every node. |

Every node also needs the same `DATABASE_URL`, `CILICA_PUBLIC_URL` and `CILICA_MASTER_KEY`.

Without Valkey, several nodes still store and sync everything correctly, because PostgreSQL is the source of truth. But a device only hears about changes pushed through its own node until its next sync, and rate limits are counted per node.

Runtime settings need no extra setup. A change made on one node reaches the others within about 5 seconds.

> **Note:** Move from disk to S3 storage before you add a second node. The server doesn't copy existing files between the two for you.

## Node roles

`CILICA_ROLES` says what a process does. Give a comma-separated list, or `all`.

| Role | What it does |
| --- | --- |
| `api` | Answers every HTTP request: the app's sync, the account pages, the web editor, the management API and the dashboard. On a new server it also prints the first-run setup link. |
| `realtime` | Holds the WebSocket connections for live updates (`/api/v1/realtime`) and transcription streams (`/api/v1/transcribe/stream`). |
| `worker` | Runs background jobs: sending email, delivering webhooks, housekeeping and erasing deleted accounts. |
| `tasks` | Starts people's server-run scheduled tasks every minute and runs each one in a `cilica-task-runner` process. |

`api` and `realtime` share one listener on `CILICA_PORT`. A node with only `realtime` answers WebSocket upgrades and `/healthz` and nothing else, so your load balancer must send the two WebSocket paths to `realtime` nodes and everything else to `api` nodes. If every public node runs both roles, no routing is needed.

A few rules:

- At least one node must run `worker`, or no email is sent and nothing is cleaned up.
- Any node can add a job to the queue. Only `worker` and `tasks` nodes take jobs from it.
- A `tasks` node needs the `cilica-task-runner` binary. The number of runs at once is set per node (`remoteTasks.concurrency` in [Settings](/docs/self-hosting/settings/)).

An example split. On the public nodes, behind the load balancer:

```ini
CILICA_ROLES=api,realtime
```

On one or more background nodes:

```ini
CILICA_ROLES=worker,tasks
```

### Task nodes without the API

Task runner processes read the owner's notes and call the AI gateway through the server's own API. By default they reach it on the same machine, at `http://127.0.0.1:<CILICA_PORT>`. A node that runs `tasks` without `api` has no API of its own, so the server refuses to start until you set `CILICA_RUNNER_API_URL` to the internal address of an `api` node:

```ini
CILICA_ROLES=worker,tasks
CILICA_RUNNER_API_URL=http://api-1.internal:8080
```

Use an internal address, not the public one.

## Read replica

Set `DATABASE_REPLICA_URL` to a PostgreSQL read replica and the server sends reads that can be slightly out of date to it, such as lists in the dashboard. Writes and anything that must be current still go to the primary. Each node opens a pool of `DATABASE_POOL_SIZE` connections (default 20) to the primary and another to the replica, so count both against your database's connection limit.

The replica is optional. Add it when the primary is busy with reads, not before.

## Upgrades with several nodes

Migrations run under a lock, so when nodes start together exactly one applies them. Migrations only add to the database, so old and new nodes can run side by side while you restart them in turn. See [Upgrade the server](/docs/self-hosting/upgrade/).

The exception is a master key rotation: restart every node together. See [Master key](/docs/self-hosting/master-key/).

## Graceful shutdown

On `SIGTERM` or `SIGINT` a node finishes what it is doing before it exits:

1. Each live connection is told to reconnect, after a random pause of up to 5 seconds so devices don't all arrive at another node at once. Then the connection is closed.
2. The node stops taking new requests.
3. Background jobs in progress get up to 30 seconds to finish. Jobs that don't finish are picked up again later.
4. Database connections close once their queries are done.

Give the process enough time to do this before your service manager or orchestrator kills it. A little over 30 seconds is enough.

## A separate dashboard port

Set `CILICA_ADMIN_PORT` to serve the dashboard on its own port and remove it from the public port. `api` nodes open that port. Keep it on your private network and don't publish it through the public load balancer. `CILICA_ADMIN_URL` is the address admins open, when it isn't the public host on that port. See [Admin dashboard](/docs/self-hosting/admin-dashboard/).

The management API stays on the public port either way.

## Related

- [Configuration](/docs/self-hosting/configuration/)
- [Reverse proxy](/docs/self-hosting/reverse-proxy/)
- [Logs and health](/docs/self-hosting/logs-and-health/)
- [Optional parts](/docs/self-hosting/optional-parts/)

<!-- CHECK: No hardware sizing or "how many people one node serves" is given: there are no load tests (inventory: UNVERIFIED "1 vCPU, 1 GB"). -->
<!-- CHECK: The Valkey realtime hub has no automated test. Confirm multi-node live updates work before this page is published as-is. -->
<!-- CHECK: Minimum Valkey/Redis version is unverified; the page says "any Redis-compatible server works", taken from the inventory's component table. Soften if needed. -->
<!-- CHECK: "The server doesn't copy existing files between the two for you" (disk to S3): no migration tool exists in the code I read; confirm and, if possible, document a supported way to move blobs. -->
<!-- CHECK: What an `api`-only node answers to a WebSocket upgrade, and whether sticky sessions are needed for anything (the page assumes none are). -->
<!-- CHECK: "such as lists in the dashboard" as an example of replica reads comes from the management operations using `db.reader`; confirm which client reads use the replica. -->
<!-- CHECK: "Jobs that don't finish are picked up again later" on shutdown: inferred from job leases; confirm. "A little over 30 seconds" termination grace is my recommendation from the 30 s job timeout plus up to 10 s database close. -->
<!-- CHECK: S3 bucket CORS for the web editor's downloads is unverified and not mentioned here; the optional-parts or requirements page may need it. -->
