---
title: Ask Cilica
description: Open Cilica's panel, ask about your notes and meetings, tell it what to change, and follow what it does step by step.
---

Cilica is the assistant built into the app. It can search and read every note and transcript you have, answer questions about them, and make changes that you can review and undo.

Cilica is part of the desktop app. The web editor has no assistant panel.

## Before you start

Cilica needs a language model. If none is set up, the panel shows a notice with a **Set up** button that opens **Settings › AI**. See [Models and keys](/docs/using/models-and-keys/).

## Open the panel

Press <kbd>Cmd</kbd>+<kbd>J</kbd>, or <kbd>Ctrl</kbd>+<kbd>J</kbd> on Windows and Linux. The same keys hide it again. The shortcut works while you are typing in a note.

There are other ways in:

- Click the **Ask Cilica** button in the title band. It shows while the panel is closed.
- Open the command palette with <kbd>Cmd</kbd>+<kbd>K</kbd> (<kbd>Ctrl</kbd>+<kbd>K</kbd> on Windows and Linux), type a question and choose **Ask Cilica about “…”**, or press <kbd>Cmd</kbd>+<kbd>Enter</kbd> (<kbd>Ctrl</kbd>+<kbd>Enter</kbd>). The panel opens with your text in the message box. It is not sent until you send it.
- Select several notes in the sidebar, right-click and choose **Ask Cilica about {n}**. The message box is filled in with the titles of those notes, ready for you to finish the sentence.

## Ask something

1. Type in the box that reads **Ask, or tell Cilica what to do**.
2. Press <kbd>Enter</kbd> to send. <kbd>Shift</kbd>+<kbd>Enter</kbd> adds a line.
3. To stop Cilica while it works, press <kbd>Esc</kbd> or click **Stop**.

A message can be up to 20,000 characters. For anything longer, put the text in a note and ask about the note.

### Suggestions

With no conversation open, the panel shows the heading **Ready when you are** and up to three ideas under **Suggested**. Click one to send it at once. The ideas depend on where you are: a meeting note offers things like **List action items** and **Draft a follow-up email**, a written note offers **Tighten this note** or **Find related notes**, and Home offers **Weekly digest**.

For a note with content, your fast model writes ideas specific to that note in the background. To stop that, turn off **Suggest things to do** in **Settings › AI**. Cilica then uses your model only when you ask it something.

## What Cilica can do

Cilica works only inside your notes. It has no web access and cannot run commands or touch other files on your computer.

| Kind of work | What Cilica can do |
| --- | --- |
| Find | Search titles, note text and transcripts. It can narrow a search by category, date, tag, person, meeting app, and whether a note is a meeting or a written note. It can also look in Trash when you ask. |
| Read | Open a note in full, including text found in its images. Read a transcript with speaker names and times. Look at a note's earlier versions. List your categories, Saved people and scheduled tasks. |
| See images | Look at the images in a note, if the model you chose can see images. |
| Add and organise | Create a note. Create or rename a category. Move notes into a category. Name a speaker in a transcript or link them to a Saved person. Set up a scheduled task. |
| Edit | Change part of a note or add to its end. Rename a note. Cilica edits the passages that need changing and never rewrites a whole note in one go. |
| Remove and merge | Move notes to Trash. Merge 2 to 10 notes into one. Delete categories. Delete a Saved person and their voiceprint. |

Reading happens freely. Edits come to you as a diff to accept. Anything that removes or merges always asks first. [Review and undo Cilica's changes](/docs/using/review-and-undo/) explains each guard.

:::diff
title: Acme kickoff
  Pricing was the main topic.
- We talked about maybe sending a quote at some point soon.
+ Send Acme a quote by Friday.
  Sam owns the follow-up.
:::

## Give Cilica context

Cilica knows where you are in the app when you send a message. A line on the resting screen tells you what it can see, for example **Cilica can see this note, and opens others when it needs them.**

With each message Cilica receives:

- The title of the open note, if there is one.
- Whether you are on the **Notes** or **Transcript** panel.
- The open note's category.
- Whether a recording is running.
- The text you have selected in the note, up to 4,000 characters.

Note text and transcripts are not sent up front. Cilica opens what it needs as it works, and each thing it opens is listed as a step.

To point Cilica at something:

- **A passage:** select it in the note before you ask. "Make this shorter" then applies to the selection.
- **A note:** open it, or name it by title in your message.
- **Several notes:** select them in the sidebar and use **Ask Cilica about {n}**.
- **A time span or a person:** say so. "Meetings with Sam since March" is enough for Cilica to search by person and date.

There is no way to attach files to a message, and there are no @-mentions.

> **Note:** If the open note has images and your model cannot see images, a mark beside the message box says the images are not included. With **Find text in images** on, Cilica can still read the words found in them.

## Watch Cilica work

While Cilica works, the header counts the time (for example **Working · 8 s**) and the conversation shows one line per step:

- **Reading your question…** before the first step.
- A line for each thing it does, such as **Searching your notes for “pricing”**, **Reading “Acme kickoff”** or **Drafting an edit to “Acme kickoff”**. Click a line to see the details of that step.
- **Writing it down…** before the answer.

A row at the foot of the panel lists the notes this request touches, each with a verb: reading, editing, moving, **waiting on you** when a change needs your answer, and so on.

### The read marker

If the note Cilica is working on is open in the editor, a soft marker washes over the part it is reading or editing. A suggested edit stays marked until you accept or reject it.

### Answers and citations

Answers are plain text. When Cilica refers to a moment in a meeting, it cites the note title and a time. The time appears as a small chip: click it to open the transcript at that moment, with the recording if the audio is still kept.

### The "What changed" receipt

When a request that changed something finishes, a **What changed** card lists every change that was applied, one row each, and how many notes Cilica read. Click a row to open that note. **Undo all** at the foot of the card reverses the whole request.

### Leave it running

You can close the panel or switch conversation while Cilica works. It keeps going. When you are not watching, a notification tells you that it finished, that it stopped with an error, or that it needs your answer (**Cilica needs your OK**, with a **Review** button).

## Conversations

Each request starts or continues a conversation. Cilica names a conversation after its first exchange.

- **New conversation** in the panel header returns to the resting screen.
- The resting screen lists your most recent conversations, with running ones first. **See all {N} conversations** opens the full list, grouped under **Today**, **Yesterday** and **Earlier**.
- **Delete this conversation** removes one. A notification offers **Undo** for a few seconds.

### How long conversations are kept

Conversations are deleted 7 days after their last message. To change this, open **Settings › AI** and set **Delete conversations after** to 1 day, 7 days, 30 days, 90 days or Never.

Deleting a conversation does not undo anything. Changes Cilica made to your notes stay, and they stay listed in Cilica activity.

## Limits for one request

| Limit | Value |
| --- | --- |
| Message length | 20,000 characters |
| Steps Cilica can take | 40 |
| Changes it can make | 200 |
| Notes it can change | 1,000 |
| Notes it can change before it must ask you | 5 |

When Cilica reaches the step limit it stops and says so. Ask it to continue if there is more to do. In a long conversation the oldest exchanges are dropped from what the model sees to keep within its limits. Start a new conversation if Cilica seems to have lost the thread.

## Requests that work well

Say what you want, which notes it concerns, and what the result should look like.

| Instead of | Try |
| --- | --- |
| "Summarise." | "List the action items from this meeting with owners and due dates." |
| "What did we say about pricing?" | "What did we decide about pricing in the Acme meetings since March? Quote the moments." |
| "Clean up my notes." | "Find notes in Research that cover the same topic and suggest which to merge." |
| "Fix this." (nothing selected) | Select the paragraph, then: "Tighten this without changing the meaning." |
| "Email." | "Draft a follow-up email to the people in this meeting covering the decisions and who owes what." |
| "Remind me weekly." | "Set up a task that runs every Monday at 09:00 and lists open action items from the last 7 days." |

A few habits help:

- **One job per message.** "Move the three interview notes into Hiring" is clearer than a list of unrelated chores.
- **Name the scope.** "In this note", "in the Clients category" and "from the last two weeks" all save Cilica from searching everything.
- **Ask for evidence.** "Cite the meeting and time" gives you chips you can click to check the answer.
- **Review before you move on.** Edits wait for you at the bottom of the conversation until you answer them.

## Related

- [Review and undo Cilica's changes](/docs/using/review-and-undo/)
- [Models and keys](/docs/using/models-and-keys/)
- [Scheduled tasks](/docs/using/scheduled-tasks/)
- [Keyboard shortcuts](/docs/using/keyboard-shortcuts/)

<!-- CHECK: The resting screen has a "Cilica can see your search for …" line in code, but the search query is never passed to Cilica, so it is left out. Confirm it should stay out. -->
<!-- CHECK: Error notices in the panel link to "Open Settings › Cilica" while the page is labelled "AI". The page avoids quoting that label; fix the copy or confirm. -->
<!-- CHECK: "A notification offers Undo for a few seconds" after deleting a conversation: the exact toast duration is not in the inventory. -->
<!-- CHECK: The limits table rewords "40 model steps, 200 write calls, 1,000 distinct notes" for readers. Confirm the plain wording is acceptable. -->
