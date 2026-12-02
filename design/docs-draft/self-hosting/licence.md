---
title: Licence
description: The Cilica Server License in plain terms, covering who can run the server for free, who pays and what is not allowed.
---

The Cilica server is source-available under the Cilica Server License 1.0.0. You can read the code, run it and change it, but the licence limits who may use it for free, so it is not open source.

This page is a summary. The [licence text in the server repository](https://github.com/Benzo-Fury/cilica-server/blob/main/LICENSE.md) is what counts. If the two disagree, the licence text wins.

> **Note:** The desktop app has a different licence. It is open source under the AGPL-3.0, and free for everyone, companies of any size included. This page is about the server only.

## Who can run it for free

:::columns left=check right=lock
### Free to run
- **Personal.** For yourself, members of your household and people you know personally, free of charge, as long as you do not offer access to the public.
- **Small organisations.** For the benefit of your company, if it has 10 or fewer people in total working as employees and independent contractors.
- **Non-commercial organisations.** Charities, non-profit educational institutions and public research organisations, whatever their size or funding. Government institutions are not covered by this.
- **Evaluation.** Any company, of any size, for up to 30 days, to try the software without relying on it for real work.

---

### Needs a commercial licence, or is not allowed
- **Needs a commercial licence.** An organisation whose use is not covered on the left. That mainly means organisations with more than 10 people, government institutions included.
- **Not allowed.** Running it as a service for others.
- **Not allowed.** Charging for it.
- **Not allowed.** Getting round a licence key check.
:::

### How the 10 people are counted

The limit counts the people who work for your company, not the accounts on your server. Employees and independent contractors both count. So do the people in affiliates: companies yours controls, is controlled by, or shares an owner with.

### Growing past 10

If your company was covered as a small organisation and grows past 10 people, you may keep using the server for 60 days from the day it first did. By the end of that time you need a commercial licence, or you stop using the server for your company.

## Who pays

An organisation whose use is not covered above needs a separate commercial licence. The [Cilica Commercial License](https://github.com/Benzo-Fury/cilica/blob/main/licenses/COMMERCIAL-LICENSE.md) covers self-hosting for organisations over the limit. The other option is to use Cilica's own hosted service on a team plan, where Cilica runs the server for you.

## What is not allowed

These apply to everyone, whatever their size, and whether or not money changes hands.

- **Running it as a service for others.** You may not run the server, or a changed version of it, so that third parties use its features over a network as a hosted or managed service. That includes offering sync, storage, accounts or team management for Cilica to other people or organisations. Running it for your own company, or for your household and people you know personally, is not this.
- **Charging for it.** You may not charge anyone for a copy of the software, or for changes or new works based on it.
- **Getting round a licence key check.** The licence says some features may check for a licence key. You may not remove, alter, bypass or disable such a check.
- **Using the name or logo.** The licence gives no rights in the name "Cilica" or the Cilica logo. Those are covered by the [trademark policy](https://github.com/Benzo-Fury/cilica/blob/main/TRADEMARKS.md).

## What you may do with the source

For any of the permitted uses above, you may:

- read and audit the code
- run it
- change it and build new works on it
- give copies to others, with or without your changes, free of charge

When you give anyone a copy of any part of the software, they must also get the licence terms, or the address of the terms, and every plain-text line that begins with `Required Notice:`.

## Other terms worth knowing

- **Patents.** The licence includes a patent licence. It ends if you make a written claim that the software infringes a patent.
- **Fixing a violation.** The first time you are told in writing that you have broken the terms, your licences continue if you come into full compliance, and take practical steps to correct past violations, within 32 days of the notice.
- **No warranty.** As far as the law allows, the software comes as is, and the licensor is not liable for damages.
- **No transfer.** You may not sublicense or transfer your licences to anyone else.

## If you are not sure

Read the [licence text](https://github.com/Benzo-Fury/cilica-server/blob/main/LICENSE.md). It is short, and its Definitions section says exactly what "your company", "affiliates" and "use" mean. If your case is still unclear, ask before you rely on the server for work.

## Related

- [Self-hosting overview](/docs/self-hosting/overview/)
- [Requirements](/docs/self-hosting/requirements/)
- [Quick start with Docker Compose](/docs/self-hosting/quick-start/)

<!-- CHECK: the LICENSE.md link assumes the server repo is public at github.com/Benzo-Fury/cilica-server with a `main` branch. The local checkout has no git remote. -->
<!-- CHECK: the commercial licence and trademark policy links are the ones written in LICENSE.md (app repo, `licenses/COMMERCIAL-LICENSE.md` and `TRADEMARKS.md`). Confirm both resolve. -->
<!-- CHECK: contact address. LICENSE.md points to https://cilica.app, the app links https://cilica.si/self-host and the dashboard says cilica.si/server. The page gives no contact address until one is chosen. -->
<!-- CHECK: commercial pricing is not set, and the names "Team plan" and "Enterprise" come from docs/licensing.md only. The page says "team plan" without a price and does not name Enterprise. -->
<!-- CHECK: no licence key check exists in the server code today, although LICENSE.md anticipates one. The page reports only what the licence says. Decide which story to tell. -->
<!-- CHECK: docs/licensing.md says the licence texts were drafted without a lawyer. Have this summary reviewed with the licence. -->
<!-- CHECK: the dashboard's System page counts accounts on the server against "10 people", which differs from the licence (it counts the company's workforce). The page follows the licence. -->
