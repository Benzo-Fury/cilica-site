---
title: Set up email
description: Connect your Cilica server to SMTP, Resend or Postmark, set the From address, and check that mail arrives.
---

A fresh server sends no email. It only notes in its log that an email would have gone out. This page connects a real transport, so people other than the owner can use the server.

## Why email matters

The server sends these emails:

- address verification after someone signs up with a password
- sign-in links
- password reset links
- invites to a shared note, for people without an account
- a notice to a person each time they clear their notes to start over

Without a working transport:

| What someone tries | What happens |
| --- | --- |
| Sign up with a password | They cannot verify their address, so they cannot sign in. |
| Sign in with a link | The link never arrives. |
| Reset a password | The link never arrives. |
| You create an account for someone | They get no sign-in link, so they cannot get in. |
| Share a note with someone who has no account | The invite is not delivered. |

Only the owner works without email, because the owner is created with a password at setup and its address is marked as verified.

The dashboard reminds you: until email is connected, Home lists **Connect email**, and Settings warns that sign-in links won't reach anyone.

## Transports

| Transport | Dashboard name | What you need |
| --- | --- | --- |
| `log` | Log only | Nothing. The default. No email is sent. |
| `smtp` | SMTP | An SMTP server address with a user and password. |
| `resend` | Resend | A Resend API key with permission to send. |
| `postmark` | Postmark | A Postmark server token. |

### Log only

Nothing is sent. For each email, the server logs a warning, "email not sent because no email transport is set up", with the subject and a fingerprint of the recipient. The body, and any link in it, is not logged.

> **Warning:** If the server runs with `NODE_ENV=development`, it prints each unsent email in full to the console, sign-in links included. Anyone who can read the log can then sign in as that person. Run real servers with `NODE_ENV=production`, which is the default when the variable is not set.

### SMTP

Give the full address, with the user and password in it.

| Address starts with | Connection |
| --- | --- |
| `smtps://` | TLS from the start. Usually port 465. |
| `smtp://` | Starts plain, then must switch to TLS with STARTTLS. The server refuses to send if the mail server does not offer it. Usually port 587. |

```text
smtps://user:password@smtp.example.com:465
```

If the user name or password contains characters such as `@`, `:` or `/`, percent-encode them.

### Resend and Postmark

Create an API key in the provider's dashboard and paste it into **Email API key**. For Postmark this is the server token, and email goes out on the message stream named `outbound`.

Both providers accept mail only from a sender you have verified with them. Set the From address to match.

## Where to set it

### In the dashboard

Open Settings › Email. Changes take effect from the next email the server sends.

| Field | Setting | What to enter |
| --- | --- | --- |
| How email is sent | `email.transport` | Log only, SMTP, Resend or Postmark. |
| From address | `email.from` | The sender people see, such as `Cilica <hello@example.com>`. |
| SMTP server | `email.smtpUrl` | The full SMTP address. Only for SMTP. |
| Email API key | `email.apiKey` | The key. Only for Resend and Postmark. |

**SMTP server** and **Email API key** are secrets. They are encrypted at rest and never shown again after you save. You can only replace them.

### With environment variables

Each setting can be fixed by an environment variable instead. A setting fixed this way is locked in the dashboard, which shows "Set by the environment".

| Setting | Environment variable | Example |
| --- | --- | --- |
| `email.transport` | `CILICA_EMAIL_TRANSPORT` | `smtp` |
| `email.from` | `CILICA_EMAIL_FROM` | `Cilica <hello@example.com>` |
| `email.smtpUrl` | `SMTP_URL` | `smtps://user:password@smtp.example.com:465` |
| `email.apiKey` | `CILICA_EMAIL_API_KEY` | Your provider's key |

For example, in `.env`:

```ini
CILICA_EMAIL_TRANSPORT=smtp
CILICA_EMAIL_FROM=Cilica <hello@example.com>
SMTP_URL=smtps://user:password@smtp.example.com:465
```

Restart the server after you change environment variables. The full list of settings is in [Settings](/docs/self-hosting/settings/).

## The From address

Always set a From address. If you leave it empty, the server uses your server's name with the address `no-reply@localhost`, and mail providers are likely to refuse that.

Use an address at a domain your provider has verified. Up to 200 characters, in either form:

```text
hello@example.com
Cilica <hello@example.com>
```

## Check that mail arrives

The dashboard has no test button, so send yourself a real email.

1. Save the email settings.
2. Open `https://<your server>/signin` in a private browser window.
3. Enter the owner's email address and choose **Email me a sign-in link**.
4. Check the inbox. The link works once, for 10 minutes.

To check delivery to someone else's address, create an account for a second address you own under People, with **Email a sign-in link** ticked.

### If nothing arrives

Email is sent by a background job, so a failure does not show on the page you were on.

1. Check the spam folder.
2. Open Activity in the dashboard and choose the **Jobs** tab. A failed email shows there with the reason. The server tries each email up to 8 times, with a growing wait between tries, before it gives up.
3. Fix the cause, then retry the failed job from the same page.

Common reasons, in the server's own words:

| Message | What to do |
| --- | --- |
| "Email is set to SMTP but no SMTP server is set. Add one in Settings." | Fill in **SMTP server**. |
| "The SMTP server refused the email: …" | Read the rest of the message. Usually the user, password, port or From address is wrong, or the mail server does not offer TLS. |
| "No email API key is set. Add one in Settings." | Fill in **Email API key**. |
| "The email provider refused the email (HTTP …). Check the API key and From address." | Check that the key can send and that the From address is verified with the provider. |

Home also lists failed jobs under what needs you.

## What the emails contain

- Each email is plain text, with an HTML version of the same words.
- There are no tracking pixels and no remote images.
- An email waiting to be sent is encrypted in the database with a key derived from the master key, because it holds a one-time link.
- In the log, email addresses appear as fingerprints, not in the clear.

## Related

- [First run](/docs/self-hosting/first-run/)
- [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/)
- [Settings](/docs/self-hosting/settings/)
- [Logs and health](/docs/self-hosting/logs-and-health/)

<!-- CHECK: there is no "send a test email" action in the dashboard or API (none found in src/). The page uses the sign-in link flow as the test. Confirm the flow with password sign-in on: the sign-in page shows "Email me a sign-in link" as a separate choice. -->
<!-- CHECK: whether a sign-in link request for the owner works when the owner has two-factor or a passkey only, and whether the private-window test is the best check. -->
<!-- CHECK: "If the user name or password contains characters such as @, : or /, percent-encode them" is standard URL practice (nodemailer parses the URL), not stated in the repo. -->
<!-- CHECK: Postmark: "server token" is Postmark's own term for the key sent as X-Postmark-Server-Token, and the stream name `outbound` is hard-coded in src/email/mailer.ts. Confirm the wording. -->
<!-- CHECK: an environment variable change needs a restart. Settings fixed by the environment are read from the process environment. Confirm no reload exists. -->
<!-- CHECK: the Jobs tab showing "the reason" for a failed email. The inventory says Jobs lists failed jobs with retry. Confirm the error text is shown there. -->
