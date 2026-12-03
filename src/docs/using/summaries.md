---
title: "Meeting summaries"
description: "What Cilica writes in a meeting note after a call, how your own jottings are used, and how to edit, undo or retry a summary."
---

When a recording ends, Cilica writes the meeting up in the note: a short summary, the decisions, who owes what, and what is still open. The transcript stays alongside on the **Transcript** panel.

## What a meeting note contains

After you stop a recording, the note's control reads **Writing notes…** and the view moves to the **Notes** panel. The text appears as it is written. The note cannot be edited until it finishes.

The summary always has the same sections, in this order:

| Section | What is in it |
| --- | --- |
| **Summary** | Two to four sentences on what the meeting was about. |
| **Decisions** | One line for each decision, with the time it was made, such as `[12:34]`. |
| **Action items** | A checklist. Each item names the owner, the task, a due date or "no date", and the time it came up. |
| **Open questions** | What was raised and not settled. |
| **Your notes** | Anything you wrote in the note yourself, kept as you wrote it. This section appears only if you wrote something. |

A section with nothing to report reads "None". An action item looks like this:

```text
- [ ] Sam: send the revised quote (due: Friday) [12:34]
```

Speakers are named as they appear in the transcript, so naming people gives you better action items. See [Speakers and people](/docs/using/speakers-and-people/).

The sections are fixed. There are no summary templates.

### Quotes

Cilica also picks up to three lines from the meeting, word for word. They are not placed in the note. You find them under the transcript, in a section headed **Lines worth keeping**, each with its speaker and time. Click one to jump to that moment and play the recording from there, if the audio is still kept.

### Title and snippet

Cilica also writes a one-line snippet for the sidebar, and a short title when the note still has the title it was given automatically.

- A note named after a meeting app, such as "Zoom meeting · 14:05", gets a new title from the summary.
- A note named "Recording · 14:05", which is what a recording you start yourself is called, keeps that name, and so does "Google Meet · 14:05".
- A title you typed yourself is never replaced.

Rename the note whenever you like: click its title and type.

## How your jottings are woven in

What you type in the note during a call does two jobs.

- **It guides the summary.** Your jottings are given to the model along with the transcript, as a sign of what you cared about. If you wrote "pricing?" halfway through, the summary pays attention to the pricing discussion.
- **It is kept as it is.** Your words are not rewritten or merged into the summary's sections. They are placed below the summary under **Your notes**, exactly as you typed them.

This holds for text you wrote before the recording too. If you record into a note you already had, what was in it is treated as your jottings.

Anything you add while Cilica is still finishing the meeting is kept as well.

> **Tip:** Jot the things a transcript cannot know: why a point matters to you, what you want to follow up, a name spelled correctly.

## Which model writes it

The summary is written by the model set as **Assistant and summaries** in **Settings › AI**. The title and snippet are written by the **Titles and suggestions** model. See [Models and keys](/docs/using/models-and-keys/).

The transcript text and your jottings are sent to that model. Audio is not. If you use a local Ollama model, nothing leaves your computer.

For a very long meeting, Cilica condenses the transcript in parts first and then writes the summary from those. How long a meeting has to be depends on the provider. Local models reach that point soonest, so long meetings take longer to summarise with them.

Summaries are only as good as the transcript and the model. A larger model writes better notes, and a transcript with named speakers gives it more to work with.

## Edit a summary

The summary is ordinary Markdown in your note. Once it has finished, edit it like any other text: correct a name, tick off an action item, delete a section you do not need.

You can ask Cilica to rework it: "Shorten the summary to two sentences", or "Add owners to the action items from the transcript". Its edit comes back as a diff for you to accept, unless you turned on **Apply edits without asking**. See [Review and undo Cilica's changes](/docs/using/review-and-undo/).

## Undo a summary

Writing the summary counts as a change by Cilica, so it is recorded and can be reversed.

- Open **Cilica activity** from the foot of the page list in Settings. The row reads "Wrote the meeting notes for {title}". Click **Undo** on it.
- Or open the note's **More** menu, choose **Show history**, and restore the version from before the summary.

Either way, the transcript is untouched.

## If the summary was not written

| What you see | What to do |
| --- | --- |
| **Transcript saved**, with a reason | No model is set up, or the provider is not ready. Click **Open settings** and fix what the message names. The recording and transcript are safe. |
| **Meeting notes not written** | The model failed this time. Click **Try again** on the notification. |
| **Meeting notes not written**, saying the meeting has no transcript to summarise | Nobody was heard, so there is nothing to summarise and trying again will not help. Check the microphone and the system audio permission before your next meeting. See [Record a meeting](/docs/using/record-a-meeting/). |

Setting up a model after **Transcript saved** does not write the summary for that meeting. Summaries are written when a recording ends, and the notification offers no way back. Once a model is set up, open the meeting note and ask Cilica for the notes, for example "Write meeting notes for this note from its transcript."

There is no menu item that writes a summary again on demand. **Try again** appears only on the notification after a failure, and only until the notification closes. To get a different summary of a finished meeting, ask Cilica in the panel, for example "Rewrite this note's summary from the transcript, with more detail on the budget discussion."

> **Note:** When a summary is written again for a note, after a retry or when you record into the same note again, everything above **Your notes** is replaced by the new summary. Text under **Your notes** is kept. Move anything you want to keep under that heading first.

## Scheduled tasks and meetings

Scheduled tasks never run while you are recording or while a summary is being written, so the two do not compete for the model or change the note under each other.

## Related

- [Record a meeting](/docs/using/record-a-meeting/)
- [Speakers and people](/docs/using/speakers-and-people/)
- [Models and keys](/docs/using/models-and-keys/)
- [Review and undo Cilica's changes](/docs/using/review-and-undo/)
