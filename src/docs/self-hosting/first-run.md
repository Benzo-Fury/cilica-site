---
title: "First run"
description: "Create the owner account with the setup link, secure it with a passkey or two-factor, then connect the desktop app and a browser."
---

A fresh server has no accounts. Whoever can read its log creates the first one, the owner, with a one-time setup link. This page covers that, then connecting the app.

Before you start, the server must be running and reachable at its public address. See [Quick start with Docker Compose](/docs/self-hosting/quick-start/) and [Reverse proxy](/docs/self-hosting/reverse-proxy/).

## Find the setup link

When a server with no owner starts, it logs a warning:

```text
this server has no owner yet; open the dashboard and use this setup code
```

The log entry has a `setupUrl` field with the link, which ends in `/admin/setup?code=…`.

- **The code works for 24 hours**, and only once.
- **The server stores only a hash of the code.** Reading the database does not give it away.
- **Until an owner exists, the server's front page sends you to `/admin/setup`.** The page still asks for the code.

### Get a new code

If you lost the link, or the 24 hours have passed, print a new code. The server logs the link only when it makes a code, so a restart inside the 24 hours does not show it again.

With Docker Compose:

```bash
docker compose run --rm server setup-code
```

With the single binary, using the same environment variables as the server:

```bash
cilica-server setup-code
```

The command prints the code. Open `https://<your server>/admin/setup` and enter it. Once the server has an owner, the command prints "This server already has an owner, so there's nothing to set up."

## Create the owner

Setup has four steps: Setup code, Owner account, Passkey, Name.

1. Open the setup link. If you opened `/admin/setup` without a code, enter it under **Setup code**.
2. Under **Create the owner account**, enter **Your name**, **Email** and **Password**. The password needs at least 12 characters.
3. Select **Create the owner account**.
4. Add a passkey, or choose **Use an authenticator app instead**. See the next section.
5. Under **Name this server**, enter a **Server name**, or leave it empty to keep the name Cilica. People see this name when they sign in from the app, and in emails.
6. Select **Open the dashboard**.

The owner can do everything in the dashboard, including adding other admins. Its email address is marked as verified, so it can sign in before email is set up.

Setup then closes for good. Opening the setup page again says "This server is already set up".

## Add a passkey or two-factor

The dashboard opens only for admins whose account has a passkey or two-factor sign-in set up, so it does not open until the owner has one of them.

- **A passkey** is quicker. It uses Touch ID, a security key or your phone. Select **Add a passkey**.
- **An authenticator app** works where passkeys do not. Choose **Use an authenticator app instead**, confirm your password, scan the code with your app, and enter the 6-digit code it shows. Then store the backup codes somewhere safe. Each one signs you in once if you lose the app.

> **Note:** Passkeys are tied to the server's public host name. Open the dashboard on that host name, not on an IP address or another name. On any other address the browser refuses to make the passkey, and the dashboard tells you the address where passkeys work.

Dashboard sign-ins last 12 hours. Destructive actions, such as deleting an account or replacing a provider key, ask you to confirm it is you again. See [Admin dashboard](/docs/self-hosting/admin-dashboard/).

## What is left to set up

The dashboard's Home page lists what still needs you. On a fresh server it shows three things:

| Home shows | What it means | Where to go |
| --- | --- | --- |
| Connect email | "Sign-in links and confirmations go nowhere until it's set up." | [Email](/docs/self-hosting/email/) |
| Add a transcription provider | "People can't transcribe in the cloud until one is on." | [Providers](/docs/self-hosting/providers/) |
| Add an AI provider | "The app's assistant needs a provider and a model." | [Providers](/docs/self-hosting/providers/) |

Email comes first: without it, nobody but the owner can sign in. The two providers are optional. People can transcribe on their own devices and use their own model keys without them.

Also worth doing now:

- **Decide who can sign up.** The default is invite only, which means you create each account. See [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/).
- **Back up the master key** if you have not yet. See [Master key](/docs/self-hosting/master-key/).
- **Add the web editor or the task runner**, if you want them. See [Optional parts](/docs/self-hosting/optional-parts/).

## Connect the desktop app

The app signs in through your browser, then sets up encryption on the computer.

### During setup of a new install

1. At the step **How do you want to use Cilica?**, choose **Use my own server**.
2. In **Server address**, type your server's host name, such as `notes.example.com`.
3. Select **Look up**. The app shows the server's name and what it offers.
4. Select **Sign in with your browser**. Your browser opens the server's sign-in page.
5. Sign in, then select **Allow** to give the app on this computer access to your account.
6. Go back to Cilica and follow the steps to set up encryption. Save the recovery key it shows you.

### In an install you already use

1. Open Settings, then **Account and sync**.
2. Under **Your own server**, type the host name in **Server address**, then select **Look up** or press <kbd>Enter</kbd>. The app ticks off three checks: reaching the host, checking it's a Cilica server, and reading what it offers.
3. Review the server's name, version and **What it offers**, then select **Sign in**.
4. Sign in in your browser, then select **Allow**.
5. Back in Cilica, set up encryption and save your recovery key.

### If the lookup fails

The app says "That server didn't work." followed by the reason:

| The app says | What to check |
| --- | --- |
| "Cilica could not reach `<host>`. Check the address and your internet connection, then try again." | Nothing answered: the host name, DNS, a firewall, the reverse proxy or its TLS certificate. |
| "`<host>` took too long to answer. Try again in a moment." | The server or the proxy is up but slow or stuck. Check the server's log. |
| "`<host>` doesn't look like a Cilica server. Check the address with whoever runs it." | Something answered, but not the Cilica server. The proxy is probably sending the request elsewhere, or the address is wrong. |
| "That address sends Cilica to `<address>`. Use that address instead." | The server or proxy redirected the app. The app never follows redirects, so type the address it names. |
| "This server needs a newer version of Cilica. Update Cilica, then try again." | The server is newer than the app. Update the app. |
| "This server is too old for this version of Cilica. Ask whoever runs it to update it." | [Upgrade the server](/docs/self-hosting/upgrade/). |

Things to know:

- **You can type a bare host name.** The app adds `https://`. It uses `http://` only for addresses on the same computer: `localhost`, names ending in `.localhost`, `127.0.0.1` and `::1`.
- **One server at a time.** A computer is connected to one server. Moving to another server is an export and an import, not a transfer between servers.
- **A second computer needs unlocking.** After signing in, it gets your keys from another device's approval, your recovery key or a passkey. See [Encryption and unlocking](/docs/using/encryption-and-unlocking/).

More on the app's side is in [Accounts and servers](/docs/using/accounts-and-servers/).

## Sign in from a browser

Open `https://<your server>/`. You are sent to the sign-in page. After you sign in:

- If the web editor is installed, turned on, and included in your plan, Cilica opens at `/app`. The browser then unlocks like a new computer.
- Otherwise you see **You're signed in**, which says why the browser can't open your notes, links to the desktop app and shows the server's address to type into it. Admins also get an **Open the admin dashboard** button.

The web editor is an optional part. See [Optional parts](/docs/self-hosting/optional-parts/) to install it, and [Web editor](/docs/using/web-editor/) for how it works.

## Related

- [Email](/docs/self-hosting/email/)
- [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/)
- [Providers](/docs/self-hosting/providers/)
- [Admin dashboard](/docs/self-hosting/admin-dashboard/)
