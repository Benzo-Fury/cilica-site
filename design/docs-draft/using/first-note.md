---
title: Write your first note
description: A ten-minute tour of Cilica. Write a note, link it, search, ask Cilica for one change, and record a first meeting.
---

This tour takes about ten minutes and touches each main part of Cilica once. Every step links to the page that covers it in full.

## Before you start

Install Cilica and go through setup. See [Install Cilica](/docs/using/install/).

Steps 5 and 6 need two things you may have skipped in setup:

- A language model for Cilica, set in **Settings › AI**. See [Models and keys](/docs/using/models-and-keys/).
- A speech model or a cloud transcription service, set in **Settings › Transcription**. See [Transcription](/docs/using/transcription/).

## 1. Create a note

1. Press <kbd>Cmd</kbd>+<kbd>N</kbd>, or <kbd>Ctrl</kbd>+<kbd>N</kbd> on Windows and Linux. You can also choose **New note** at the top of the sidebar.
2. Type a title, for example `Trip to Lisbon`.
3. Press <kbd>Enter</kbd> to move into the body.

There is no save button. Cilica saves a moment after you stop typing. A note you leave completely blank is discarded.

## 2. Write some Markdown

Type Markdown and the editor formats it as you go.

1. Type `## ` and a heading, such as `## Things to book`.
2. On a new line, type `- ` to start a list.
3. Type `[ ] ` at the start of a list item to turn the list into a task list.
4. Wrap a word in two asterisks, like `**flights**`, to make it bold.

You can also select text and use the format bar that appears under it.

Full reference: [Markdown reference](/docs/using/markdown/).

## 3. Link two notes

1. Create a second note and call it `Packing list`.
2. Go back to the first note.
3. Type `[[`. A list called **Link to a note** opens.
4. Type `pack`, then press <kbd>Enter</kbd> to link to "Packing list".

Click the link to open the other note. Under each note, a **Connections** section now shows what links to it.

More on links: [Links, tags and properties](/docs/using/links-tags-properties/).

## 4. Find something

1. Press <kbd>Cmd</kbd>+<kbd>K</kbd>, or <kbd>Ctrl</kbd>+<kbd>K</kbd> on Windows and Linux.
2. Type a word from one of your notes. Matches appear as you type.
3. Now try plain language: type `edited today`. Cilica turns the phrase into a filter, shown as a chip under the search box.
4. Press <kbd>Enter</kbd> to open the selected result.

The same box runs commands, such as **New category** or **Open graph**.

Everything search understands: [Search your notes](/docs/using/search/).

## 5. Ask Cilica to do one thing

Cilica is the assistant. It can read your notes and change them, and you can undo what it does.

1. Open the first note.
2. Press <kbd>Cmd</kbd>+<kbd>J</kbd>, or <kbd>Ctrl</kbd>+<kbd>J</kbd> on Windows and Linux, to open Cilica.
3. Type `Turn this note into a checklist` and press <kbd>Enter</kbd>.
4. Cilica reads the note and suggests an edit. The suggestion appears as a card that shows what would change.
5. Choose **Accept** to apply the edit, or **Reject** to leave the note as it is.

To take back a change you accepted, choose **Undo** on the message that appears. You can also press <kbd>Cmd</kbd>+<kbd>Z</kbd> (<kbd>Ctrl</kbd>+<kbd>Z</kbd> on Windows and Linux) while the cursor is not in a text field.

If the box reads "Set up Cilica in Settings first", choose a model in **Settings › AI**.

More: [Ask Cilica](/docs/using/ask-cilica/) and [Review and undo changes](/docs/using/review-and-undo/).

## 6. Record a first meeting

You do not need a real call for this. Talking to yourself for a minute is enough.

1. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> on Windows and Linux. This shortcut works even when Cilica is in the background.
2. The first time, Cilica shows a reminder that recording other people may need their consent. Choose **Start recording**.
3. Cilica creates a meeting note and opens its **Transcript** panel. Speak, and the words appear.
4. To stop, press the same shortcut again or use the stop button beside the timer at the top of the note.
5. Wait while the note shows "Writing notes…". Cilica then writes a summary into the note, with decisions, action items and open questions.

Switch between the summary and the transcript with the **Notes** and **Transcript** control at the top of the note.

If no model is set up, the transcript is still saved, and Cilica writes the summary once a model is chosen.

More: [Record a meeting](/docs/using/record-a-meeting/) and [Summaries](/docs/using/summaries/).

## Where to go next

Each part of the tour has a page that covers it in full.

:::cards
- [Markdown reference](/docs/using/markdown/) {art=note}: Everything the editor formats as you type.
- [Links, tags and properties](/docs/using/links-tags-properties/) {art=link}: More on linking one note to another.
- [Search your notes](/docs/using/search/) {art=search}: Everything search understands.
- [Ask Cilica](/docs/using/ask-cilica/) {art=gateway}: Ask about your notes and tell Cilica what to change.
- [Review and undo changes](/docs/using/review-and-undo/) {art=check}: Accept, reject and undo what Cilica does.
- [Record a meeting](/docs/using/record-a-meeting/) {art=mic}: Record a call and get a transcript and a summary.
:::

## Related

- [Concepts](/docs/using/concepts/)
- [Organise your notes](/docs/using/organise/)
- [Keyboard shortcuts](/docs/using/keyboard-shortcuts/)

<!-- CHECK: The example prompt "Turn this note into a checklist" is modelled on the built-in suggestion "Turn into a checklist". Confirm that a model reliably answers it with an edit card rather than applying a change directly. -->
<!-- CHECK: The welcome note says "click Record in the sidebar", but the sidebar has no Record button (SPEC MISMATCH in the inventory). The tour uses the shortcut only. -->
