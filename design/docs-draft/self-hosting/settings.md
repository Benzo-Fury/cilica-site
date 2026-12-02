---
title: Settings
description: Every runtime setting of the Cilica server, with its dashboard label, key, default and the environment variable that can fix it.
---

Runtime settings are the ones you can change while the server runs: its name, who can sign up, how email is sent, and which services are on. You change them in the admin dashboard or through the management API.

## How settings work

- **Where they are stored.** In the server's database. Secret settings (the SMTP address and the email API key) are sealed with the [master key](/docs/self-hosting/master-key/). The dashboard and API never show a secret again, they only say whether one is set and let you replace it.
- **How fast a change applies.** Each node keeps a setting for up to 5 seconds before reading it again, so a change reaches every node within about 5 seconds. Nothing needs a restart.
- **Who changed what.** Every change is written to the audit log.
- **Through the API.** `GET /api/manage/v1/settings` lists them and `PUT /api/manage/v1/settings/<key>` with a body of `{ "value": … }` changes one. See [Management API](/docs/self-hosting/management-api/).

## Fixing a setting with an environment variable

Most settings name an environment variable that overrides the stored value. While that variable is set, the setting can't be changed in the dashboard or the API. The dashboard shows the field as locked and says:

```text
This setting is fixed by the CILICA_SIGNUP_POLICY environment variable. Change it there.
```

Override values are read differently from the start-up variables in [Configuration](/docs/self-hosting/configuration/):

| Kind of setting | How to write the value | Example |
| --- | --- | --- |
| Text | As it is | `CILICA_SERVER_NAME=Example notes` |
| List | Separated by commas | `CILICA_SIGNUP_DOMAINS=example.com,example.org` |
| Switch | JSON, so exactly `true` or `false` | `CILICA_WEB_EDITOR=false` |
| Number | JSON, so digits only | `CILICA_INVITE_DAYS=30` |

> **Note:** Overrides are not checked when the server starts. A bad value, such as `CILICA_WEB_EDITOR=off`, only fails when the server first reads that setting, and the feature that needs it then returns an error. After changing an override, open the dashboard page that shows the setting and confirm it reads as you expect.

## Name and branding

Dashboard: **Settings**, section **Name and branding**.

| Label | Key | Default | Environment override | What it does |
| --- | --- | --- | --- | --- |
| Server name | `server.name` | `Cilica` | `CILICA_SERVER_NAME` | Shown in the app when people sign in, and in emails. 1 to 60 characters. |

## Sign-up and sign-in

Dashboard: **Settings**, section **Sign-up and sign-in**.

| Label | Key | Default | Environment override | What it does |
| --- | --- | --- | --- | --- |
| Who can sign up | `signup.policy` | `invite` | `CILICA_SIGNUP_POLICY` | `open` (Anyone), `invite` (Invite only), `domains` (Allowed email domains) or `closed` (Closed). See [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/). |
| Allowed email domains | `signup.allowedDomains` | empty | `CILICA_SIGNUP_DOMAINS` | The email domains that can sign up when the policy is `domains`. Up to 200. |
| Email and password | `auth.password` | on | none | Allow signing in with an email and password. |
| Sign-in links by email | `auth.magicLink` | on | none | Allow signing in with a link sent by email. |

Passkey sign-in is always available and has no setting.

## Email

Dashboard: **Settings**, section **Email**. See [Email](/docs/self-hosting/email/) for setting up each provider.

| Label | Key | Default | Environment override | What it does |
| --- | --- | --- | --- | --- |
| How email is sent | `email.transport` | `log` | `CILICA_EMAIL_TRANSPORT` | `log` (Log only), `smtp`, `resend` or `postmark`. `log` sends nothing. It only records that an email would have been sent. |
| From address | `email.from` | empty | `CILICA_EMAIL_FROM` | The From address, for example `Cilica <hello@example.com>`. Up to 200 characters. |
| SMTP server | `email.smtpUrl` | empty | `SMTP_URL` | The SMTP server, as `smtps://user:password@host:465`. Must start with `smtp://` or `smtps://`. Secret. |
| Email API key | `email.apiKey` | empty | `CILICA_EMAIL_API_KEY` | The API key for Resend or Postmark. Secret. |

## Operator links

Dashboard: **Settings**, section **Operator links**. Each is an `http` or `https` address, or empty.

| Label | Key | Default | Environment override | What it does |
| --- | --- | --- | --- | --- |
| Upgrade link | `links.upgrade` | empty | `CILICA_LINK_UPGRADE` | Where the app's Upgrade button goes. Leave it empty to hide the button. |
| Billing link | `links.billing` | empty | `CILICA_LINK_BILLING` | Where people manage billing. Leave it empty to hide it. |
| Privacy link | `links.privacy` | empty | `CILICA_LINK_PRIVACY` | Your privacy page. |
| Support link | `links.support` | empty | `CILICA_LINK_SUPPORT` | Where people get help. |

## Web editor

Dashboard: **Services**, section **Web editor**.

| Label | Key | Default | Environment override | What it does |
| --- | --- | --- | --- | --- |
| Web editor | `webEditor.enabled` | on | `CILICA_WEB_EDITOR` | Lets people whose plan includes it use Cilica in their browser at `/app`. Turning it off also stops browsers that are already signed in. Needs the web editor build installed. See [Optional parts](/docs/self-hosting/optional-parts/). |

## Sharing

Dashboard: **Services**, section **Sharing**.

| Label | Key | Default | Environment override | What it does |
| --- | --- | --- | --- | --- |
| Sharing notes | `sharing.enabled` | on | `CILICA_SHARING` | Lets people whose plan includes it share notes with other people. Turning it off stops new sharing. Notes already shared stay readable to the people in them. |
| Shared links | `sharing.links` | on | `CILICA_SHARING_LINKS` | Lets people share a note with anyone who has its link. Turning it off closes every link at once. |
| Live presence and cursors | `sharing.collaboration` | on | `CILICA_COLLABORATION` | Shows who else is in a shared note, with their cursors, as they edit. Edits sync either way. |
| Days an invite stays open | `sharing.inviteDays` | `14` | `CILICA_INVITE_DAYS` | How many days an invite to a shared note stays open for someone without an account. 1 to 90. |

## Remote tasks

Dashboard: **Services**, section **Remote tasks**.

| Key | Default | Environment override | What it does |
| --- | --- | --- | --- |
| `remoteTasks.enabled` | on | `CILICA_REMOTE_TASKS` | Lets people's scheduled tasks run on this server while their computers are off. Needs the task runner and an AI provider. |
| `remoteTasks.concurrency` | `2` | `CILICA_REMOTE_TASKS_CONCURRENCY` | How many task runs each task-runner node does at once. 1 to 64. |
| `remoteTasks.maxRunMinutes` | `10` | none | How long one task run may take before the server stops it. 1 to 60. |

## What is not a setting

These are managed in the dashboard too, but they are not in the settings list and have no environment override:

- AI and transcription providers and their keys (**Services**). See [Providers](/docs/self-hosting/providers/).
- Plans and what each person or organisation is granted (**Plans**, **People**).
- Admins and their roles (**Settings**, section **Team and roles**).
- Service accounts, API keys and webhooks (**Developers**).

## Related

- [Configuration](/docs/self-hosting/configuration/)
- [Admin dashboard](/docs/self-hosting/admin-dashboard/)
- [Email](/docs/self-hosting/email/)
- [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/)

<!-- CHECK: Exact dashboard labels for the three Remote tasks settings (the inventory gives the section but not the field labels), so the table has no Label column there. -->
<!-- CHECK: Dashboard labels "Sharing notes", "Shared links", "Live presence and cursors", "Days an invite stays open", "Upgrade link", "Billing link", "Privacy link", "Support link" come from the inventory; confirm against src/admin/client/pages. -->
<!-- CHECK: `email.from` default: the catalogue default is an empty string; the inventory says the effective sender falls back to "<server.name> <no-reply@localhost>". The page says "empty" and leaves the fallback to the email page. -->
<!-- CHECK: The note on lazy override validation says "the feature that needs it then returns an error"; confirm what an operator actually sees (SettingError or a JSON parse error on first read). -->
