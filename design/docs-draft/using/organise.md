---
title: Organise your notes
description: Use the sidebar and categories, move and rename notes, bring back earlier versions, and restore notes from Trash.
---

Notes are organised in the sidebar, in categories that you name. This page covers the sidebar, categories, moving and renaming, version history and Trash.

## The sidebar

The sidebar runs down the left of the window.

| Part | What it holds |
| --- | --- |
| Top row | Buttons for **New category**, **New note** and **Hide sidebar**. |
| **Search** | Opens the command palette. See [Search your notes](/docs/using/search/). |
| Notes | Notes with no category come first, with no heading. Each category follows as a small heading with its notes underneath. |
| **Shared with me** | Notes other people have shared with you. Shown only when there are some. |
| Bottom rows | **Graph**, **Scheduled tasks**, **Saved people** and **Settings**. |

A note with no title shows as "Untitled". Hold the pointer over a note for a moment to see a short preview of its text. A microphone icon marks the note that is being recorded.

To hide or show the sidebar, press <kbd>Cmd</kbd>+<kbd>\\</kbd>, or <kbd>Ctrl</kbd>+<kbd>\\</kbd> on Windows and Linux.

### Open notes in tabs

By default the window shows one note at a time. To keep several open, turn on **Open notes in tabs** in **Settings › General**. Tabs run along the bottom of the window, up to 12 at once. A note you only look at shares one preview tab. Notes you create or write in keep their own. Middle-click a note to open it in a new tab.

## Create notes and categories

| To | Do this |
| --- | --- |
| Create a note | Press <kbd>Cmd</kbd>+<kbd>N</kbd> (<kbd>Ctrl</kbd>+<kbd>N</kbd> on Windows and Linux), or choose **New note**. The note goes into the same category as the note you have open. |
| Create a note in a category | Right-click the category heading and choose **New note in {category}**. |
| Create a category | Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>), or choose **New category**. Type a name and press <kbd>Enter</kbd>. |

## Categories

Categories are one flat list. A note is in one category or in none, and a category cannot hold another category. In menus, "no category" is called **Notes**.

- **Fold or unfold** a category by clicking its heading. Cilica remembers which ones are folded.
- **Rename** it by double-clicking the heading, or select it and press <kbd>F2</kbd>.
- **Reorder** categories by dragging a heading up or down.
- **Delete** it by right-clicking the heading and choosing **Delete category**. Its notes are not deleted. They move to **Notes**, and nothing goes to Trash.

## Move notes

There are four ways to move a note:

- **Drag it** in the sidebar: into a category, between two notes to reorder, or onto the zone at the top of the list that takes it out of its category.
- **Right-click it** and choose **Move to**, then **Notes** or a category.
- **From the open note**, click the category chip under the title, or choose **Move to** in the **More** menu.
- **From the keyboard**, focus a note in the sidebar and press <kbd>Alt</kbd>+<kbd>Up</kbd> or <kbd>Alt</kbd>+<kbd>Down</kbd> to move it one step within its list.

After a move, a message appears with **Undo**.

### Move several notes at once

Select more than one note in the sidebar, then right-click the selection.

| To | Do this |
| --- | --- |
| Add or remove one note | <kbd>Cmd</kbd>-click it (<kbd>Ctrl</kbd>-click on Windows and Linux) |
| Select a range | <kbd>Shift</kbd>-click the last note |
| Select every note shown | Focus a note, then press <kbd>Cmd</kbd>+<kbd>A</kbd> (<kbd>Ctrl</kbd>+<kbd>A</kbd>) |
| Clear the selection | Press <kbd>Esc</kbd>, or click somewhere else |

The menu offers **Move {N notes} to**, **Ask Cilica about {N notes}** and **Move {N notes} to Trash**. Dragging one selected note carries the whole selection.

## Rename a note

- In the open note, click the title and type.
- In the sidebar, double-click the note, or focus it and press <kbd>F2</kbd>. Press <kbd>Enter</kbd> to save or <kbd>Esc</kbd> to cancel.
- Right-click the note and choose **Rename**.

When you rename a note, Cilica updates links to it in your other notes. See [Links, tags and properties](/docs/using/links-tags-properties/).

## Version history

Cilica keeps earlier versions of every note, so you can see what changed and go back.

1. Open the note.
2. Open the **More** menu at the top right and choose **Show history**. You can also run **Show note history** from the command palette.
3. Pick a version from the **Versions** list. Each one says whether you or Cilica made it, and when.
4. Read what was added and removed since that version.
5. Choose **Restore this version** to go back to it.

Restoring keeps the current text as a version too, and the message that follows has **Undo**.

### When versions are saved

| When | What is saved |
| --- | --- |
| While you write | The previous text, when the newest version is more than 5 minutes old. |
| Before every change Cilica makes | The text as it was. |
| Before a restore | The text as it was. |

Cilica keeps the 50 most recent versions of each note. Versions that Cilica made in the last 30 days are kept on top of that limit.

Version history is in the desktop app only, and it stays on the computer where the versions were made. It is not synced.

## Trash

Moving a note to Trash does not delete it straight away. Notes stay in Trash for 30 days, then they are deleted for good.

### Move a note to Trash

- Press <kbd>Cmd</kbd>+<kbd>Backspace</kbd> (<kbd>Ctrl</kbd>+<kbd>Backspace</kbd> on Windows and Linux) with the note open and the cursor outside a text field. With several notes selected in the sidebar, the shortcut moves the selection.
- Right-click a note and choose **Move to Trash**.
- Choose **Move to Trash** in the note's **More** menu.

A message appears with **Undo**.

### Find Trash

Trash is not in the sidebar. Open it in one of two ways:

- Open **Settings** and choose **Trash** at the foot of the page list.
- Open the command palette and run **Open Trash**.

### Restore or delete

Each note in Trash shows when it was deleted and how many days it has left.

- Choose **Restore** to put a note back.
- Choose the delete icon on a row to delete that note forever.
- Choose **Empty Trash** to delete everything in it.

You can select several notes, as in the sidebar, and restore or delete them together.

> **Warning:** Deleting a note forever removes the note, its version history and, for a meeting, its recording. This cannot be undone.

## Where Cilica activity is

**Cilica activity** lists everything the assistant read or changed, with an **Undo** while it still applies. Like Trash, it is not in the sidebar. Open **Settings** and choose **Cilica activity** at the foot of the page list, or run **Open Cilica activity** from the command palette. See [Review and undo changes](/docs/using/review-and-undo/).

## What does not exist

To save you looking: Cilica has no nested categories, no pinned notes and no note templates.

## Related

- [Search your notes](/docs/using/search/)
- [Links, tags and properties](/docs/using/links-tags-properties/)
- [Review and undo changes](/docs/using/review-and-undo/)
- [Keyboard shortcuts](/docs/using/keyboard-shortcuts/)

<!-- CHECK: The sidebar preview tooltip appears after about 900 ms and only when the note has a snippet. Described as "for a moment". -->
<!-- CHECK: Trash is emptied of notes older than 30 days by an hourly check that purges at most once every 24 hours, so a note can outlast 30 days by up to a day. Not stated on the page. -->
<!-- CHECK: "Select a category and press F2" assumes the heading can take keyboard focus. Confirm. -->
<!-- CHECK: Whether Trash and the category controls behave the same in the web editor was not confirmed; only version history is stated as desktop only. -->
