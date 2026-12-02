---
title: Management API
description: Automate a Cilica server with API keys, scopes, idempotent writes and signed webhooks. Every dashboard action is available.
---

The management API offers every action in the admin dashboard to your other systems: creating accounts, granting plans from a billing service, reading usage, and more. Like the dashboard, it works with metadata only and can't read anyone's content.

## Base path and OpenAPI document

The API lives under `/api/manage/v1` on the server's public address. It stays there when the dashboard has its own port or is turned off.

The full reference is an OpenAPI 3.1 document that the server generates from its own code:

```text
https://notes.example.com/api/manage/v1/openapi.json
```

It needs no key, so you can read it before you have one. Each operation lists its `operationId`, the scope it needs (`x-cilica-scope`), its parameters and its request and response shapes.

Errors always have this shape:

```json
{ "error": { "code": "not_found", "message": "There's no account with that id.", "requestId": "…" } }
```

## Service accounts and API keys

An API key belongs to a **service account**, which stands for one system that calls the API. Create both in the dashboard on **Developers**.

1. Create a service account and give it a name.
2. Make a key for it and choose its scopes.
3. Copy the key. It is shown once. The server keeps only a hash of it.

A key looks like `cilica_<prefix>.<secret>`. Send it on every request:

```text
Authorization: Bearer cilica_<prefix>.<secret>
```

Each key can be limited in four ways:

| Limit | What it does |
| --- | --- |
| Scopes | What the key may do. At least one. |
| Expiry | A date and time after which the key stops working. |
| IP allowlist | Up to 50 addresses or ranges, such as `203.0.113.0/24`. Empty means anywhere. |
| Signed requests | Every request must also carry a signature (see below). |

A request with a wrong, expired or revoked key, or from an address outside the allowlist, gets the same `401` answer, so a caller can't tell which part was wrong.

To rotate a key, make a new one, switch your system to it, then revoke the old one. Disabling a service account stops all its keys at once.

> **Note:** The IP allowlist uses the client address the server works out. Behind a reverse proxy, set `CILICA_TRUSTED_PROXIES` or `CILICA_CLIENT_IP_HEADER` first, or every request appears to come from the proxy. See [Reverse proxy](/docs/self-hosting/reverse-proxy/).

### Scopes

| Scope | Allows |
| --- | --- |
| `accounts:read` | Read accounts, their devices, sessions and server-run tasks, and the server overview. |
| `accounts:write` | Create, rename, suspend, restore, sign out and delete accounts. |
| `organizations:read` | Read organisations and their members. |
| `organizations:write` | Create and delete organisations, add and remove members. |
| `plans:read` | Read plans and add-ons. |
| `plans:write` | Create, change and archive plans, set the default. |
| `entitlements:read` | Read what an account or organisation has been granted. |
| `entitlements:write` | Grant and remove plans. |
| `usage:read` | Read usage, per account and across the server. |
| `sharing:read` | Read shared notes and links, by metadata. |
| `sharing:moderate` | Revoke a shared link. |
| `webhooks:manage` | Manage webhook endpoints and deliveries. |
| `service-accounts:manage` | Manage service accounts and API keys. |
| `settings:read` | Read settings, providers and system details. |
| `settings:write` | Change settings, providers and models. |
| `audit:read` | Read the audit log. |
| `jobs:read` | Read background queues, failed jobs and task runs. |
| `jobs:write` | Retry failed jobs, delete a server-run task, give the task runner a new key. |
| `admins:manage` | List admins and change their roles. |

### Signed requests

A key made with signing required comes with a signing secret, also shown once. Each request must then carry two more headers:

- `X-Cilica-Timestamp`: the current time in milliseconds since 1970.
- `X-Cilica-Signature`: the HMAC-SHA256, in hex, of the string below, keyed with the signing secret.

```text
<timestamp>\n<METHOD>\n<path with query>\n<SHA-256 of the body, in hex>
```

The four parts are joined by newline characters. The path includes `/api/manage/v1` and any query string. For a request with no body, hash the empty string. The timestamp must be within 5 minutes of the server's clock.

### Idempotency keys

Any write may carry an `Idempotency-Key` header (up to 200 characters). If the same key arrives again with the same request, the server returns the first response and does nothing more, so a retry after a timeout is safe. The same key with a different request gets `409` with the code `idempotency_mismatch`. Keys are remembered for 24 hours.

Destructive operations **require** the header through the API and answer `400` without it. The OpenAPI document marks the header as required on those operations.

## A read call

List the five newest accounts. This needs `accounts:read`.

```bash
curl "https://notes.example.com/api/manage/v1/accounts?limit=5" \
  -H "Authorization: Bearer $CILICA_API_KEY"
```

```json
{
  "accounts": [
    {
      "id": "…",
      "email": "ada@example.com",
      "name": "Ada",
      "role": "user",
      "emailVerified": true,
      "suspended": false,
      "suspendedReason": null,
      "twoFactorEnabled": false,
      "createdAt": "…"
    }
  ],
  "next": null
}
```

`limit` goes up to 200. When `next` isn't `null`, pass it as `before` to get the next page. `search` matches an email, a name or an id.

## A write call

Grant a plan to an account until a date. This needs `entitlements:write`. Calling it again for the same account and plan updates the existing grant, which is how a billing service moves `validUntil` forward each period.

```bash
curl -X PUT "https://notes.example.com/api/manage/v1/entitlements" \
  -H "Authorization: Bearer $CILICA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: invoice-2041" \
  -d '{
    "subjectType": "user",
    "subjectId": "<account id>",
    "planId": "<plan id>",
    "validUntil": "2027-01-31T00:00:00Z",
    "externalRef": "invoice-2041"
  }'
```

`subjectType` is `user` or `organization`. Leave `validUntil` out for a grant with no end. `graceDays` (default 14) is how long the plan keeps working after `validUntil`. Get plan ids from `GET /plans`.

## Operation groups

Paths are below `/api/manage/v1`. The OpenAPI document has every parameter and shape.

| Group | Paths | What you can do |
| --- | --- | --- |
| Accounts | `/accounts`, `/accounts/{id}/…` | List and search, create (emails a sign-in link), read, rename, suspend and restore, sign out everywhere, list devices and sessions, reset two-factor, resend verification, export metadata, read usage, delete. |
| Organisations | `/organizations`, `/organizations/{id}/members` | List, create, read, add and remove members, delete. |
| Plans and entitlements | `/plans`, `/entitlements` | List, create, change and archive plans, set the default. List, grant and remove what an account or organisation gets. |
| Service accounts, keys and webhooks | `/service-accounts`, `/api-keys/{id}`, `/webhooks`, `/webhook-deliveries/{id}/replay` | Manage service accounts and their keys. Manage webhook endpoints, read deliveries, replay one, rotate a secret. |
| Providers | `/ai/providers`, `/ai/models`, `/transcription/providers` | Add, change, test and delete AI and transcription providers, set their keys, manage AI models. |
| System | `/settings`, `/audit`, `/jobs/failed`, `/admins` | Read and change settings, read the audit log, list and retry failed jobs, list admins and change roles. |
| Insights | `/overview`, `/system`, `/usage`, `/jobs/queues` | Health and counts, versions and node details, usage for a month, background queues and schedules. |
| Remote tasks | `/remote-tasks`, `/remote-tasks/runs`, `/accounts/{id}/remote-tasks` | Read whether tasks are offered, runner health and run history. Delete a server-run task. Give the task runner a new key. |
| Sharing | `/sharing`, `/sharing/spaces`, `/sharing/links` | Read counts, shared notes and links by metadata. Revoke a link. |

Deleting an account answers `202`: the server schedules the deletion and erases the account's data in the background.

Every change through the API is written to the [audit log](/docs/self-hosting/admin-dashboard/) with the service account as the actor. The API has no rate limits of its own, so protect keys with scopes, expiry and an allowlist.

## Webhooks

A webhook tells your system when something happens on the server. Add an endpoint on **Developers** in the dashboard, or with `POST /webhooks`, and choose its events.

Endpoints must use `https` and resolve to a public address. The server checks the address again on every delivery, sends to the address it checked and never follows redirects. To deliver to a private network address, set `CILICA_WEBHOOKS_ALLOW_PRIVATE=true`, which also allows plain `http` to private addresses only.

### Events

| Event | Sent when |
| --- | --- |
| `account.created` | An account is created. Includes the email address. |
| `account.suspended` | An account is suspended. |
| `account.restored` | A suspension is lifted. |
| `account.deleted` | An account's data has been erased. |
| `organization.member_added` | Someone joins an organisation. |
| `organization.member_removed` | Someone leaves an organisation. |
| `entitlement.changed` | A plan is granted or removed. |
| `usage.threshold_reached` | An account reaches 80% or 100% of a monthly quota. Sent once per threshold per month. |
| `share.created` | A note is shared. |
| `share.deleted` | A shared note stops being shared. |
| `link.created` | A shared link is turned on. |
| `link.disabled` | A shared link is turned off by its owner. |
| `link.revoked` | An admin revokes a shared link. |
| `remote_task.run_failed` | A server-run task fails. |

### Payload

Every delivery is a `POST` with a JSON body. Payloads carry ids and metadata, never content.

```json
{
  "id": "<event id>",
  "type": "usage.threshold_reached",
  "createdAt": "2026-12-01T09:30:00.000Z",
  "data": {
    "accountId": "…",
    "feature": "…",
    "period": "2026-12",
    "percent": 80,
    "used": 800,
    "quota": 1000
  }
}
```

When several endpoints subscribe to an event, each gets the same `id`, so you can ignore one you have already handled.

### Verify the signature

Deliveries are signed in the Standard Webhooks format, so any Standard Webhooks library can verify them with the endpoint's secret. The secret starts with `whsec_` and is shown once, when you create the endpoint or rotate its secret.

| Header | Value |
| --- | --- |
| `webhook-id` | The event id. |
| `webhook-timestamp` | When the delivery was sent, in seconds since 1970. |
| `webhook-signature` | `v1,` followed by the base64 HMAC-SHA256 of `<webhook-id>.<webhook-timestamp>.<body>`. |

The HMAC key is the secret without its `whsec_` prefix, decoded from base64. Sign the exact bytes of the body you received.

### Retries and replay

Answer with any `2xx` status within 10 seconds to accept a delivery. Anything else is retried with growing pauses, up to 12 attempts over roughly 35 to 70 minutes. After that the delivery is marked failed.

The delivery log on **Developers** shows each delivery's attempts, last status and last error. You can send any delivery again from there, or with `POST /webhook-deliveries/{id}/replay`. A replayed delivery keeps its event id.

### Rotate a secret

Rotate an endpoint's secret on **Developers**, or with `POST /webhooks/{id}/rotate-secret`. The new secret is shown once and deliveries switch to it at once, so update your receiver straight away. Deliveries that fail in between are retried.

## Related

- [Admin dashboard](/docs/self-hosting/admin-dashboard/)
- [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/)
- [Settings](/docs/self-hosting/settings/)
- [Security model](/docs/self-hosting/security-model/)

<!-- CHECK: Webhook signing key: the code decodes the secret after `whsec_` as base64url (Buffer.from(…, "base64url")), while Standard Webhooks libraries decode standard base64. Secrets containing `-` or `_` may not verify in a stock library. Confirm and either fix the server or document the decoding precisely. -->
<!-- CHECK: `usage.threshold_reached` example: the `feature` value strings are not confirmed, so `feature` is shown as "…" (`period` as "YYYY-MM" is confirmed in src/usage/metering.ts). Numbers are illustrative. -->
<!-- CHECK: Event descriptions for `share.created`, `share.deleted`, `link.created`, `link.disabled`, `entitlement.changed`, `organization.*` are inferred from the event names and the inventory; confirm the exact triggers (for example whether `link.disabled` also fires when the `sharing.links` setting is turned off). -->
<!-- CHECK: "A replayed delivery keeps its event id" follows from replay re-queuing the same delivery row; confirm. -->
<!-- CHECK: The three declared-but-never-emitted events (account.verified, entitlement.expiring, usage.period_closed) are deliberately not listed, but the dashboard and API still let you subscribe to them. -->
<!-- CHECK: "The API has no rate limits of its own" is stated plainly; decide whether to publish that. -->
<!-- CHECK (internal, do not publish): `accounts.create` takes an optional `role` with only `accounts:write`. The page does not mention `role` on create; revisit the `accounts:write` scope description after that is settled. -->
<!-- CHECK: The write example sends an Idempotency-Key although entitlements.grant is not destructive (optional there); fine, but confirm you want the example to show it. -->
