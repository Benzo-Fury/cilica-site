---
title: Sign-up and plans
description: Choose who can create an account on your Cilica server, group people into organisations, and decide what each plan includes.
---

Two things decide what a person can do on your server: whether they can get an account at all, and what their plan includes. A fresh server is invite only, and its one plan includes everything with no limits.

## Sign-up policy

The sign-up policy decides who can create an account by themselves. Set it in the dashboard under Settings › Sign-up and sign-in, in **Who can sign up**. It applies to new sign-ups from the moment you save. People who already have an account keep it whichever you choose.

| Policy | Dashboard name | Who can sign up |
| --- | --- | --- |
| `open` | Anyone | Anyone with the server's address. |
| `invite` | Invite only | Nobody by themselves. You create each account. This is the default. |
| `domains` | Allowed email domains | Only addresses at the domains you list. |
| `closed` | Closed | Nobody new. |

The setting is `signup.policy`, and its environment override is `CILICA_SIGNUP_POLICY`.

Things to know:

- **There are no invite codes.** With `invite`, an admin or the management API creates each account. For someone trying to sign up by themselves, `invite` and `closed` behave the same, and only the message differs.
- **Allowed domains do not include subdomains.** List each one. The setting is `signup.allowedDomains`, up to 200 domains. Its override, `CILICA_SIGNUP_DOMAINS`, takes a comma-separated list.
- **Sharing follows the policy.** A person can invite someone without an account to a shared note only where the policy would let that person sign up: `open`, or `domains` with a matching address. With `invite` or `closed`, create the account first.
- **A sign-in link never creates an account.**

### Sign-in methods

The same page has two switches under **Sign-in methods**: **Email and password** (`auth.password`) and **Sign-in links by email** (`auth.magicLink`). Both are on by default. Passkeys are always available.

Passwords need 10 to 256 characters, and a person must verify their email address before a password sign-in works. That, and sign-in links, need [email](/docs/self-hosting/email/) set up.

## Create accounts for people

With the default policy, this is how everyone but you gets in.

1. Make sure email works. The new person gets in through an emailed sign-in link.
2. In the dashboard, open People.
3. Select **Create account**.
4. Enter the person's **Email** and **Name**.
5. Leave **Email a sign-in link** ticked.
6. Select **Create account**.

The person opens the link, then connects the app with your server's address. See [Accounts and servers](/docs/using/accounts-and-servers/).

Another system can do the same through the [management API](/docs/self-hosting/management-api/), with the `accounts.create` operation.

To let someone else help run the server, create their account, then give them a role under Settings › Team and roles. See [Admin dashboard](/docs/self-hosting/admin-dashboard/).

## Organisations

An organisation is a group of accounts on one team plan. Admins create them. People cannot create one themselves.

- **Members inherit the organisation's plan.**
- **Seats cap the members.** If the organisation's plan has a `seats` quota, you cannot add more members than that.
- **Members can find each other when sharing.** The app's people search suggests only members of organisations the sharer belongs to.

To create one, open Organisations and select **Create organisation**. Enter a **Name**, a **Slug** (lowercase letters, numbers and hyphens) and the **Owner's email**. The owner must already have an account.

Then open the organisation to:

- **Add member**: by email, with the role Member, Admin or Owner. They must already have an account.
- **Give a plan**: choose the plan the organisation's members get.

Deleting an organisation removes it and its plan. Members keep their accounts and their own plans.

## Plans

Plans are data, not code. A plan is a named bundle of feature switches and quotas. You define plans in the dashboard under Plans, or through the management API, and changes reach everyone on a plan at once.

### Features

A feature is on or off for a plan.

| Feature | Dashboard name | What it allows |
| --- | --- | --- |
| `sync` | Sync | Writing to the server, so notes sync between devices. Reading never needs a plan: a person whose plan ended can still download everything. |
| `webEditor` | Web editor | Using Cilica in the browser at `/app`. |
| `sharing` | Sharing | Sharing notes with named people. The people a note is shared with do not need it. |
| `linkSharing` | Sharing by link | Sharing a note with anyone who has its link. Follows `sharing` when the plan does not set it. |
| `collaboration` | Live collaboration | Seeing other people's presence and cursors in a shared note. Follows `sharing` when the plan does not set it. Edits sync either way. |
| `transcription` | Cloud transcription | Transcribing through the server's transcription provider. |
| `ai` | AI | Using models through the server. |
| `remoteTasks` | Remote tasks | Running scheduled tasks on the server. Also needs `ai`. |

### Quotas

A quota is a number. Leave one empty for no limit.

| Quota | Dashboard name and unit | What it limits |
| --- | --- | --- |
| `storageBytes` | Storage, in GB | Stored data. When it is full, new files are refused and text keeps syncing. A shared note counts against its owner. |
| `transcriptionSecondsPerMonth` | Cloud transcription, in hours a month | Audio transcribed through the server. |
| `aiCreditsPerMonth` | AI credits, a month | Credits spent on models. You set what each model costs: see [Providers](/docs/self-hosting/providers/). |
| `seats` | Seats, in people | Members of an organisation. |
| `remoteTasks` | Remote tasks, in tasks | How many tasks an account has on the server. |

Monthly quotas run over calendar months in UTC. A request that starts within the quota always finishes, even if it runs over. Only the next one is refused. So a reply or a meeting is never cut off halfway.

### The default plan

A fresh server has one plan, `standard`: "Everything this server offers, with no limits." Every feature is on and no quota is set. It is the default plan, so every account without a plan of its own gets it.

For a personal or family server there is nothing to do: everyone can use everything the server offers.

If you want tiers, open Plans and:

1. Select **Create plan**. Give it a **Name** and an **ID**. The ID is what other systems use to give the plan, and it cannot change later. Use lowercase letters, numbers and hyphens.
2. Switch on its features and fill in its quotas.
3. Choose **Make default** on the plan that accounts with no plan should get.

> **Note:** When a person's plan ends, they fall back to the default plan. If you sell or ration features, make the default your smallest plan, not `standard`.

**Archive plan…** retires a plan. Its grants stop counting at once, those accounts fall back to their other plans or the default, and the plan cannot be given again.

### Give someone a plan

A grant of a plan to a person or an organisation is called an entitlement.

- **To a person:** open People, open the account, and under **Give a plan or add-on** choose the plan. Set **Until** for an end date, or leave it empty for no end date.
- **To an organisation:** open it under Organisations and use **Give a plan**.
- **From another system:** the management API's `entitlements.grant` operation. A billing service uses it to keep the end date current.

An entitlement can also carry overrides, which change single features or quotas for that one person or organisation, and its own grace period.

A person's effective plan is worked out from their own entitlements and those of their organisations:

1. The base plan is the live plan that ends last. If there is none, it is the default plan.
2. Overrides on that entitlement apply on top.
3. Each add-on then stacks on top.

Devices pick up a change within seconds.

### Add-ons

An add-on is a plan marked to stack on a base plan instead of replacing it. Tick that option when you create the plan.

- An add-on only turns features on. It never turns one off.
- Its quotas are added to the base plan's. A quota with no limit in the base plan stays without a limit.

### Grace and lapse

An entitlement with an end date goes through three states.

| State | When | What the person has |
| --- | --- | --- |
| Active | Until the end date. Forever, with no end date. | The plan. |
| Grace | For the grace period after the end date. 14 days by default, and 0 to 90 allowed. | Still the plan. The dashboard marks the account **Grace period**. |
| Lapsed | After the grace period. | The entitlement no longer counts. The person falls back to another live plan, or the default. |

A lapse never deletes data. If the plan a person falls back to does not include `sync`, their devices can no longer write to the server but can still read and download everything. Their remote tasks pause, and resume by themselves when a plan includes them again.

## What each feature also needs on the server

A plan says what a person may use. The server must also offer it. With the default plan, this table is the whole to-do list.

| Feature | The server also needs |
| --- | --- |
| `sync` | Nothing more. |
| `webEditor` | The web editor build installed, and the **Web editor** switch on. See [Optional parts](/docs/self-hosting/optional-parts/). |
| `sharing` | The **Sharing notes** switch on (`sharing.enabled`). To invite people who have no account: an `open` or `domains` sign-up policy, and email. |
| `linkSharing` | The web editor build installed, and the **Sharing notes** and **Shared links** switches on (`sharing.enabled`, `sharing.links`). The web editor switch does not need to be on. |
| `collaboration` | The **Live presence and cursors** switch on (`sharing.collaboration`). |
| `transcription` | A transcription provider that is on and is the default. See [Providers](/docs/self-hosting/providers/). |
| `ai` | A provider and at least one model on offer. See [Providers](/docs/self-hosting/providers/). |
| `remoteTasks` | The task runner installed, a model on offer, and remote tasks switched on. See [Optional parts](/docs/self-hosting/optional-parts/). |

Anything that sends email needs an email transport. See [Email](/docs/self-hosting/email/).

Plans do not control who can open the dashboard or use the management API. Roles do.

## Related

- [Providers](/docs/self-hosting/providers/)
- [Optional parts](/docs/self-hosting/optional-parts/)
- [Management API](/docs/self-hosting/management-api/)
- [Admin dashboard](/docs/self-hosting/admin-dashboard/)

<!-- CHECK: the `backup` plan feature is left out on purpose (it is checked nowhere), but the dashboard's plan editor shows a "Backup" switch. Decide whether the page should say that the switch does nothing, or hide the switch. -->
<!-- CHECK: the `standard` plan includes `backup: true` in the database. The page says "Every feature is on" without listing it. -->
<!-- CHECK: "When a person's plan ends, they fall back to the default plan" and the advice to make the default the smallest plan follow from docs/auth-and-accounts.md (base plan = live grant ending last, else the default). Confirm the behaviour, since with `standard` as the default a lapsed account keeps everything. -->
<!-- CHECK: where overrides and a custom grace period are set. The dashboard's account drawer shows "Give a plan or add-on" and "Until" only. The page does not say where, and implies the management API. Confirm whether the dashboard can set them. -->
<!-- CHECK: "Devices pick up a change within seconds" is from the dashboard toast "Members' devices update within seconds." Confirm it holds for personal grants too. -->
<!-- CHECK: possible privilege escalation flagged in the inventory: `accounts.create` accepts a `role` with only the `accounts:write` scope, so an admin or API key could create an owner. Not documented here. Fix or confirm before publishing the admin and API pages. -->
<!-- CHECK: the "Invite only" dashboard description says "People join from an invite.", but there are no invites to sign up, only admin-created accounts. The page explains the real behaviour. Consider changing the dashboard copy. -->
<!-- CHECK: the exact name of the add-on option in the plan dialog was not captured (its help text is "Stacks on top of a base plan instead of replacing it."). The page says "Tick that option". -->
<!-- CHECK: the `domains` policy and share invites: "with a matching address" is inferred from "only if the sign-up policy would let them sign up". Confirm. -->
<!-- CHECK: storage full: the inventory gives HTTP 507 `storage_full`. The page describes the effect without the code. -->
