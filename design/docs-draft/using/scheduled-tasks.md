---
title: Scheduled tasks
description: Have Cilica work through your notes on a schedule and leave suggestions for you to approve, on this computer, another one or your server.
---

A scheduled task is an instruction that Cilica carries out on a timetable, such as "list this week's open action items" every Monday. A task never changes your notes by itself. It leaves suggestions in a report, and you decide which to apply.

Scheduled tasks are part of the desktop app and need a model set up in **Settings › AI**. See [Models and keys](/docs/using/models-and-keys/).

## Open Scheduled tasks

Click **Scheduled tasks** in the sidebar, or choose **Open Scheduled tasks** in the command palette. A badge on the sidebar row counts the suggestions waiting for you across all tasks.

Each task in the list shows its schedule, what it looks at, when it runs next and when it last ran. A badge such as **3 proposals** opens the latest report.

## The built-in Notes review

Cilica comes with one task, **Notes review**. It runs every 3 days at 09:00 and looks at all your notes. Its first run waits a full 3 days, so a new install is not greeted by suggestions.

Notes review is conservative: it suggests at most 10 things per run, of three kinds.

- **Merge:** notes that cover the same topic, combined so that every fact is kept.
- **Trim:** duplicated paragraphs, stale to-dos and boilerplate. It leaves meeting summaries and recent writing alone.
- **Delete:** empty or abandoned notes, moved to Trash.

You can edit Notes review or turn it off with its switch. You cannot delete it.

## Create a task

1. Click **New task**.
2. Fill in **Name**.
3. In **What Cilica does**, write the instruction in plain language. For example: "Summarise what changed in my notes this week and list open action items with owners."
4. Under **Looks at**, choose the notes the task covers:
   - **All notes**
   - **A category**, then pick the category
   - **Recent**, then set **The last [N] days** (1 to 365)
5. Under **Runs**, choose the schedule (see below).
6. Leave **Run on schedule** on, or turn it off to create the task without starting it.
7. Click **Create task**.

A new task starts as weekly, on Monday at 09:00, looking at all notes.

You can also ask Cilica in a conversation: "Set up a task that reviews my Clients category every Friday at 16:00."

### Schedules

| Choice | Options |
| --- | --- |
| **Daily** | A time |
| **Weekly** | A day, **On Monday** to **On Sunday**, and a time |
| **Every few days** | **Every [N] days**, from 1 to 90, and a time |

Times are in 24-hour form in your local time, such as `09:00`, and follow daylight saving changes.

## Edit, pause, run or delete a task

- **Edit:** open the task's **⋯** menu and choose **Edit**. Change anything, then click **Save task**.
- **Pause:** turn off the task's switch. The task keeps its settings and reports.
- **Run now:** click **Run now** to run the task at once, whatever its schedule.
- **Delete:** open the **⋯** menu and choose **Delete**, then confirm with **Delete task**. Suggestions it already made stay in their reports until you answer them.

## When tasks run

- Cilica must be running. It checks for due tasks every 30 seconds and runs one task at a time.
- **Missed runs catch up once.** If your computer was off or Cilica was closed when a task was due, the task runs once the next time Cilica starts, and the schedule carries on from there.
- **Never during a recording.** A task that falls due while you are recording waits. A task that is already running stops when a recording starts, and its report says so. **Run now** is refused until the meeting is over.

## Review the results

When a run finishes, a notification says how many suggestions it found, for example **Notes review found 3 suggestions**, with an **Open report** button. You can also click **View report** on the task.

The report shows the run's summary and its suggestions in groups:

| Group | What it holds |
| --- | --- |
| **Merge** | Notes that cover the same topic |
| **Trim** | Content that could go |
| **Delete** | Notes, categories or people that look stale |
| **Other suggestions** | Renames, moves and new notes |

Each suggestion is a card, the same kind you see in a conversation: a diff for an edit, a preview for a merge or a new note, a list for anything moved to Trash.

1. Read the card.
2. Click **Apply** to make the change, or **Dismiss** to drop it.

With two or more suggestions waiting, **Apply all {N}** applies the lot. If any of them removes or merges notes, Cilica lists those first and asks you to confirm.

A few things to know:

- **Dismissed suggestions do not come back.** The task remembers what you dismissed, and what is still waiting, and does not suggest it again.
- **Stale suggestions are refused.** If a note changed after the suggestion was made, the card says so and stays open. Run the task again for a fresh one.
- **Applied changes are versioned.** Every change saves a version of the note first, and trashed notes stay in Trash for 30 days. See [Review and undo Cilica's changes](/docs/using/review-and-undo/).

## Choose where a task runs

If you are signed in and have more than one place a task could run, the task dialog shows a **Runs on** menu. It can list:

- **This computer**
- Your other computers on the same account
- **Cilica server**, if your server runs tasks and your account includes it

### On a computer

Only the computer you pick runs the task on schedule, so its suggestions arrive once and not once per device. **Run now** works from any of your computers. Reports and suggestions sync, so you can review them anywhere.

If the chosen computer is later removed from your account, the task moves to another of your computers and tells you why.

### On the server

A task set to **Cilica server** runs while all your computers are off. Its suggestions wait in the report for you to approve, as with any other run.

Before the first run, Cilica asks you to agree, in a dialog titled **Run {task} on {server}?** It says: "The server will be able to read your notes while this task runs."

Here is what that means, plainly:

- **Normally the server cannot read your notes.** They are encrypted on your devices before they are synced.
- **A server task is an exception you opt in to.** To run the task, your computer hands the server's task runner a key that can open your notes. The key is sealed so that only that runner can use it.
- **The runner reads the notes in the task's scope.** The dialog states the scope: all your notes, one category, or notes from the last N days. The key itself is not limited to that scope. The limit is the runner's behaviour, on a server run by whoever operates it.
- **Note text is sent to a model in readable form.** The runner works through your notes with a language model on the server side, the same way Cilica does on your computer.
- **Nothing it reads is kept.** After the run the server holds only the results, encrypted for your devices.
- **Voices stay out of it.** Saved people and voiceprints are never read by a server run.
- **Changes still wait for you.** The server can only suggest. Nothing is applied until you approve it in the app.

:::flow
laptop | Your computer | Hands over the task and a key
> Key sealed for the runner | sealed
server | The server's task runner | Reads the notes in the task's scope
> Results encrypted for your devices | sealed
laptop | Your computer | You approve each suggestion
:::

Click **Run on the server** to agree, or **Cancel** to keep the task on a computer.

Cilica asks again when you turn a server task back on or change what it looks at. Turning the task off, deleting it, changing its scope or moving it to a computer destroys the key the server held.

> **Warning:** If the dialog shows a red notice that the server's task runner has a new key, stop. Go on only if whoever runs your server confirms that they changed it. An unexpected new key can mean something other than your server is asking for access to your notes.

If your account stops including server runs, the task shows **Paused by your plan** and starts again by itself once they are included. What an account includes comes from its server.

## Limits

| Limit | Value |
| --- | --- |
| Tasks running at once | 1 |
| Interval for **Every few days** | 1 to 90 days |
| **Recent** scope | 1 to 365 days |
| Notes listed to a run up front | 300. Cilica searches for others as it needs them. |
| What a run may do | Suggest only. Every change becomes a suggestion for you. |
| What a run cannot suggest | Creating or renaming categories, naming speakers, creating other tasks |
| During a recording | Tasks do not run |

## Related

- [Review and undo Cilica's changes](/docs/using/review-and-undo/)
- [Ask Cilica](/docs/using/ask-cilica/)
- [Accounts and servers](/docs/using/accounts-and-servers/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: Interval limits differ: the dialog allows every 1 to 90 days, while the backend and Cilica's create_task accept up to 365. The page documents 1 to 90. -->
<!-- CHECK: "Note text is sent to a model in readable form" for server runs: confirm which model the server runner uses (the server's AI gateway models) and the wording, against the server docs. -->
<!-- CHECK: "After the run the server holds only the results, encrypted for your devices" is taken from docs/sync/crypto.md (task results are content envelopes) and the consent copy "nothing it reads is kept". Confirm. -->
<!-- CHECK: The description of the task key (opens every personal note; scope enforced by the runner, not by the key) comes from docs/sync/crypto.md §144. Confirm this level of detail is wanted on a user page. -->
<!-- CHECK: "Reports and suggestions sync, so you can review them anywhere" follows docs/spec.md (tasks, runs and proposals sync). Not re-verified in code. -->
<!-- CHECK: Whether changes applied from a task report can be undone from Cilica activity. Applying from a report raises no Undo toast; the page points to version history and Trash only. -->
<!-- CHECK: Whether Trim cards in reports show line numbers (spec says a git-style diff; code uses the prose diff card). Not described. -->
<!-- CHECK: "A task that is already running stops when a recording starts, and its report says so" is based on the run summary "Stopped because a recording started." -->
<!-- CHECK: Scheduled tasks are unavailable with the Claude Code provider; not mentioned because that provider is not documented. -->
