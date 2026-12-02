---
title: Admin dashboard
description: Where the Cilica server's dashboard is, how admins sign in, what each page is for, what each role can open and what it can never show.
---

Every Cilica server has an admin dashboard built in. You use it to manage people, plans, sharing, services and settings. It shows metadata only: it has no way to open anyone's notes.

## Where it is

The dashboard is at `/admin` on the server's public address, for example `https://notes.example.com/admin`.

Three environment variables change that:

| Variable | What it does |
| --- | --- |
| `CILICA_ADMIN_ENABLED=false` | Removes the dashboard and its API (`/api/admin`). The [management API](/docs/self-hosting/management-api/) stays. |
| `CILICA_ADMIN_PORT` | Serves the dashboard on its own port, bound to `CILICA_HOST`, and removes it from the public port. |
| `CILICA_ADMIN_URL` | The address admins open when the dashboard has its own port and isn't reached at the public host on that port. |

With `CILICA_ADMIN_PORT` set, the server decides what to serve by which port took the request, never by a header, so nothing sent to the public port can reach the dashboard. Keep that port off the internet and reach it over a private network or VPN.

`CILICA_ADMIN_URL` must be the public host or one of its subdomains (`admin.notes.example.com` for `notes.example.com`). Passkeys belong to the public host name, so a dashboard on an unrelated host name could not use them. The server refuses to start otherwise.

On a new server the dashboard starts with a setup page for creating the owner. See [First run](/docs/self-hosting/first-run/).

## Signing in

Admins sign in with the same account they use in the app. Three rules apply only to the dashboard:

- **Strong sign-in.** An admin must have a passkey or two-factor sign-in set up. Until they do, the dashboard asks them to add one and opens nothing else.
- **12-hour sessions.** A dashboard sign-in lasts 12 hours, then the admin signs in again. The dashboard warns shortly before it ends.
- **Confirm it's you.** Destructive actions need a sign-in less than 5 minutes old. If yours is older, a **Confirm it's you** dialog asks for your passkey, or your password and authenticator code. It must be the same admin.

Actions that ask you to confirm include: deleting an account or organisation, resetting someone's two-factor sign-in, archiving a plan, changing an admin's role, creating or revoking an API key, disabling a service account, rotating or deleting a webhook, setting or deleting a provider key, deleting a provider or model, revoking a shared link, deleting a server-run task and giving the task runner a new key.

## Getting around

Press <kbd>Cmd</kbd>+<kbd>K</kbd>, or <kbd>Ctrl</kbd>+<kbd>K</kbd> on Windows and Linux, to jump to a page or person. The dashboard has a light and a dark theme. It loads nothing from other sites: fonts and icons are part of the server.

## Pages

The sidebar has Home, then three groups.

| Page | Group | What it is for |
| --- | --- | --- |
| Home | | The health of each service, a list of what needs your attention or still needs setting up, key figures, recent admin activity and sign-ups per week. |
| People | Manage | Search and filter accounts. Open one to see its profile, plan and usage, devices, sessions, organisations and audit history. Create an account (the person is emailed a sign-in link), rename, suspend or restore, sign out everywhere, reset two-factor, resend the verification email, export the account's metadata, delete, change its plan, and see its server-run tasks. |
| Organisations | Manage | Groups of people who share a plan. See members, roles, seats and plan. Create an organisation, add or remove members, delete. |
| Moderation | Manage | Shared notes and shared links, by metadata only: who owns each, how many people are in it, its size. You can revoke a link. Nothing here opens a note. |
| Plans | Manage | Plans and add-ons with their features and quotas. Set the default plan, archive a plan. See [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/). |
| Insights | Monitor | AI credits and transcription seconds used in a month, by day and by the accounts that used most, with an export. |
| Activity | Monitor | Two tabs. **Audit log**: every change, as a sentence with before and after. **Jobs**: background queues, failed jobs you can retry, and the schedules. |
| System | Monitor | A picture of the deployment and its health, then details: version, client protocol, public address, dashboard address, storage, roles, nodes, read replica, uptime, database state and migrations, the licence, and what this server can see. |
| Services | Configure | Web editor, Sharing, Transcription providers, AI providers and models, and Remote tasks (task runner health, recent runs, giving the runner a new key). |
| Developers | Configure | Service accounts and API keys, and webhooks with their delivery log, replay and secret rotation. |
| Settings | Configure | Name and branding, Sign-up and sign-in, Email, Operator links, Team and roles. See [Settings](/docs/self-hosting/settings/). |

## Roles

An admin has one of four roles. Everyone else has the role `user` and can't open the dashboard.

| Role | What it can do |
| --- | --- |
| Owner | Everything, including giving and removing admin roles. |
| Admin | Everything except managing other admins. |
| Support | Read everything. Change nothing. |
| Billing | Read accounts, organisations and usage. Read and change plans and what people are granted. |

What that means for each page:

| Page | Owner | Admin | Support | Billing |
| --- | --- | --- | --- | --- |
| Home | Yes | Yes | Yes | Yes |
| People | Yes | Yes | Read only | Read, and change plans |
| Organisations | Yes | Yes | Read only | Read only |
| Moderation | Yes | Yes | Read only | No |
| Plans | Yes | Yes | Read only | Yes |
| Insights | Yes | Yes | Yes | Yes |
| Activity | Yes | Yes | Read only | No |
| System | Yes | Yes | Yes | No |
| Services | Yes | Yes | Read only | No |
| Developers | Yes | Yes | No | No |
| Settings | Yes | Yes, except Team and roles | Read only | No |

Pages a role can't open are left out of the sidebar. Actions it can't take are shown locked, with the role that can ("Only Billing and Admin roles can change plans."). The server checks every request against the role whatever the page shows.

### Add an admin

1. Make sure the person has an account. Create one on **People** if they don't.
2. As an owner, open **Settings**, section **Team and roles**.
3. Give the account a role and confirm it's you.

Changing a role ends that person's sessions, so the change applies at once. The server refuses to remove the role of its only owner: make someone else an owner first.

## Audit log

Every change made in the dashboard or through the management API is recorded: who did it (a person, a service account or the server itself), their address, the action, what it was done to, and the values before and after. Secrets are left out of entries.

- The entry is written in the same database transaction as the change, so there is never a change without an entry.
- The log is append-only. The database refuses to update or delete entries, and the server never prunes them.
- Reads are not recorded, except exporting an account's metadata.
- Some things people do in the app are recorded too, such as approving or removing a device, replacing a recovery key, starting over, adding or removing a passkey that unlocks notes, and sharing.

Find it on **Activity**, tab **Audit log**, or on any account's card. You can filter by the person or thing a change was made to and by who made it.

## What the dashboard can never show

The dashboard shows what the server knows, and the server holds people's content only as ciphertext. The System page says it like this: "This server can see accounts, emails, device names, sizes, timestamps and who shares with whom. It can't see note titles, notes, transcripts, attachments, people, voiceprints or settings."

So there is no page, role or setting that opens a note, a shared note, a transcript or a task. Exporting an account gives its metadata, not its content. There is also no way to sign in as someone else.

The server also sees IP addresses, user agents and usage counts. And three features that a person can turn on pass content through the server's memory while they run. [Security model](/docs/self-hosting/security-model/) covers both in full.

## Related

- [First run](/docs/self-hosting/first-run/)
- [Settings](/docs/self-hosting/settings/)
- [Management API](/docs/self-hosting/management-api/)
- [Security model](/docs/self-hosting/security-model/)

<!-- CHECK: Role-by-page table is derived from ROLE_SCOPES and PAGES (src/manage/scopes.ts, src/admin/access.ts). "Read, and change plans" for Billing on People assumes the People page exposes entitlement changes to entitlements:write holders (the inventory's locked-action example supports it); confirm in the UI. -->
<!-- CHECK: "The dashboard warns shortly before it ends" paraphrases the inventory's '"Stay signed in" warning under 5 minutes'; confirm the behaviour and wording. -->
<!-- CHECK: Keyboard shortcuts other than Cmd/Ctrl+K (`/`, `?`, `G` then a letter) are left out because their exact behaviour isn't confirmed. -->
<!-- CHECK: The dashboard System page's "Backups" note omits CILICA_MASTER_KEY, and its licence panel counts accounts on the server rather than the organisation's people; both are product copy issues, not described on this page. -->
<!-- CHECK (internal, do not publish): accounts.create accepts a `role` with only accounts:write, so the "Admin: everything except managing other admins" row may not hold until that is fixed. -->
