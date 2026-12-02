---
title: Get help
description: Where to report a bug or ask for a feature in Cilica, what to include, where release notes are and how to check your version.
---

Bugs and feature requests for the desktop app go to GitHub. This page says where, and what to include so the problem can be found quickly.

## Before you report

- Look for your symptom in [Troubleshooting](/docs/using/troubleshooting/).
- Check you are on the latest version. Open Settings › General and click **Check for updates**.
- Search the [existing issues](https://github.com/Benzo-Fury/cilica/issues) in case it is already known.

## Report a bug or ask for a feature

Open an issue on the app's repository:

```text
https://github.com/Benzo-Fury/cilica/issues
```

You need a GitHub account. Bug reports and ideas are both welcome there.

Issues are public. Do not paste note text, transcripts, API keys, your recovery key or a shared link into one.

### What to include in a bug report

- **Your version of Cilica.** See below for where to find it.
- **Your system.** For example macOS 15 on Apple silicon, Windows 11, or your Linux distribution. Say whether you installed the AppImage or the `.deb` on Linux.
- **What you did,** step by step, and what you expected to happen.
- **What happened instead,** with the exact words of any message Cilica showed.
- **What you were using,** if it matters: which transcription model or service, which provider in Settings › AI, which meeting app, and whether you are signed in to a server.
- **A screenshot,** if it shows the problem and nothing private.

If the problem is with the assistant, Settings › Cilica activity lists each step Cilica took and whether it failed. Describe the failed step in your report.

### Logs

Cilica does not write a log file. If you are asked for logs, start Cilica from a terminal and its messages appear there. On macOS, run the program inside `Cilica.app/Contents/MacOS/` from a terminal.

Windows builds have no console, so there is no output to collect there.

### Windows and Linux

When you report a problem from Windows or Linux, say exactly which system and desktop you use.

## Problems with an account or a server

The app's issue tracker is for the app. For anything about your account on a server, such as sign-in, your plan, storage or an invitation, ask whoever runs that server. In Settings › Account and sync, the **Plan** group shows a **Support** button when the server's operator has set one.

If you run a server yourself, see [self-hosting troubleshooting](/docs/self-hosting/troubleshooting/). The server has its own repository at [github.com/Benzo-Fury/cilica-server](https://github.com/Benzo-Fury/cilica-server).

## Release notes

Every release is listed on the GitHub releases page:

```text
https://github.com/Benzo-Fury/cilica/releases
```

Cilica updates itself from the same place. It checks shortly after it starts and then every six hours. With **Install updates automatically** on, which is the default, a new version downloads in the background and applies when Cilica restarts.

## Check your version

1. Open Settings with <kbd>Cmd</kbd>+<kbd>,</kbd>, or <kbd>Ctrl</kbd>+<kbd>,</kbd> on Windows and Linux.
2. Choose **General**.
3. Find **Version** under **About**.

On a Mac you can also choose **About Cilica** from the Cilica menu.

The same group shows **Your data**, the folder where Cilica keeps your notes. You can select and copy the path.

## Related

- [Troubleshooting](/docs/using/troubleshooting/)
- [Frequently asked questions](/docs/using/faq/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: confirm GitHub issues are enabled on https://github.com/Benzo-Fury/cilica and that it is the right place for feature requests too (no issue templates or discussion links exist in the repo) -->
<!-- CHECK: the name of the program inside Cilica.app/Contents/MacOS/ is not given (not confirmed for a release build); add the exact command once known -->
<!-- CHECK: whether release notes are written on each GitHub release (the releases page exists as the update source; the content of the notes is not confirmed) -->
<!-- CHECK: no security contact or private reporting route was found in the repo; the page does not mention one -->
<!-- CHECK: whether server bugs should also be filed on the server repo's issues; the page only names the repo -->
