---
title: Search your notes
description: Use the command palette to search notes and transcripts in plain language, narrow results with filters, and run commands.
---

One box does the searching in Cilica: the command palette. It searches your notes, your meeting transcripts and the text in your images, understands plain phrases such as "meetings with Sam last week", and runs commands.

## Open the command palette

Press <kbd>Cmd</kbd>+<kbd>K</kbd>, or <kbd>Ctrl</kbd>+<kbd>K</kbd> on Windows and Linux. You can also choose **Search** at the top of the sidebar.

| Key | What it does |
| --- | --- |
| <kbd>Up</kbd> and <kbd>Down</kbd> | Move through the results |
| <kbd>Enter</kbd> | Open the selected result |
| <kbd>Cmd</kbd>+<kbd>Enter</kbd> (<kbd>Ctrl</kbd>+<kbd>Enter</kbd>) | Ask Cilica about what you typed |
| <kbd>Esc</kbd> | Close the palette |

Before you type anything, the palette lists your recent notes.

## What the results show

Results are grouped. A group appears only when it has something in it.

| Group | What it holds |
| --- | --- |
| **Filters** | Filters you could add, based on the word you are typing. |
| **Notes** | Notes whose title or text matches. Text matches show the words around the match. |
| **Text in images** | Images that contain the words. Opening one selects the image in its note. macOS only. |
| **Transcript matches** | Moments in meetings where the words were said. Opening one goes to that moment in the transcript. |
| **Conversations** | Your conversations with Cilica. |
| **Tasks** | Scheduled tasks. |
| **In Trash** | Matching notes in Trash. |
| **Commands** | Things Cilica can do now, with their shortcuts. |
| **Settings** | Settings pages. |
| **Ask** | Hands your words to Cilica. See [Ask Cilica from search](#ask-cilica-from-search). |

If nothing matches, a **Close** group may list near phrases that someone said in a meeting. Choose one to search for it.

Search ignores accents, so "cafe" finds "café".

## Search in plain language

Type what you remember and Cilica reads the parts it understands as filters. The rest of your words are searched as text.

```text
meetings with Sam last week about pricing
```

This looks for meetings that Sam was in, held last week, that mention "pricing".

| To filter by | Type something like | Chip shown |
| --- | --- | --- |
| A day | `today`, `yesterday`, `tuesday`, `last night`, `yesterday afternoon` | The day |
| A period | `last week`, `this month`, `past 3 weeks`, `3 days ago`, `recently` | "Last week", "Recently" |
| A date | `14 nov`, `3 december`, `1 march 2024`, `2026-11-01`, `november` | The date |
| Before, after or between | `since monday`, `before 2026-11-01`, `until yesterday`, `between 1 nov and 5 nov` | "Since …", "Before …", "Until …" |
| A time of day | `3pm`, `at 15:30`, `2-4pm`, `after 6pm`, `noon` | "Around 3pm", "2pm to 4pm" |
| What happened on that date | `created last week`, `edited yesterday`, `recorded on tuesday`, `deleted today` | "Edited yesterday" |
| A person | `with Sam`, `with sam and alex`, `with me` | "With Sam Lee", "With you" |
| A category | `in work`, `in product ideas` | "In Work" |
| A link | `links to Roadmap`, `mentions Roadmap`, `[[Launch plan]]` | "Links to Roadmap" |
| A tag | `#pricing` | "#pricing" |
| A meeting app | `on Zoom`, `zoom calls`, `calls on teams` | "On Zoom" |
| Meetings only | `meetings`, `calls`, `recordings`, together with another filter | "Meetings" |
| Meeting length | `longer than 30 min`, `over an hour`, `under 10m`, `short calls` | "Longer than 30 min" |
| Recording or quotes | `with recording`, `no audio`, `has quotes`, `no quotes` | "Has recording", "No recording" |
| Trash | `in trash`, `deleted` | "In Trash" |
| Where it was imported from | `from notion`, `imported from apple notes` | "From Notion" |

A few details help:

- **Recent** means the last 14 days.
- A weekday on its own means the most recent one.
- **Long** meetings are over 45 minutes. **Short**, **quick** or **brief** ones are under 15.
- A time such as `3pm` covers from 15 minutes before to an hour after.
- A person's first name is enough when only one Saved person has it.
- A word such as "meeting" on its own is searched as a word. `meeting agenda` finds notes that say "meeting agenda".

## Filter chips

Each filter Cilica understood appears as a chip under the search box.

- Remove a chip to drop that filter. Its words leave the search box too.
- If Cilica read your words as a filter and you meant them as words, choose **Search the words instead**.

If the filters leave nothing, the palette says so and suggests removing one.

### Suggested filters

While you type a word, the **Filters** group offers tags, people, categories and meeting apps that start with it. Suggestions begin after two letters, or one letter after `#`. Choose one and Cilica replaces the word with the filter.

## Type filters exactly

If you prefer precise filters, type them. Put values that contain spaces in quotes, like `in:"Product ideas"`.

| Filter | Meaning |
| --- | --- |
| `in:Work` | In the category Work |
| `in:none` | In no category |
| `in:trash` | In Trash |
| `with:Sam` | Sam was in the meeting |
| `tag:pricing` | Has the tag |
| `app:Zoom` | Recorded from that meeting app |
| `from:notion` | Imported from that app. With a meeting app's name, it filters by app instead. |
| `is:meeting` | Meetings only. `is:call` works too. |
| `is:note` | Written notes only |
| `is:deleted` | In Trash |
| `has:recording`, `no:recording` | With or without audio |
| `has:quotes`, `no:quotes` | With or without quotes |
| `longer:1h`, `shorter:30` | Meeting length. A bare number is minutes. |
| `links:Roadmap` | Links to that note |
| `before:`, `after:`, `since:`, `until:`, `on:`, `date:` | By date |
| `created:`, `edited:`, `met:`, `deleted:` | By what happened on a date |
| `"exact phrase"` | The exact words |
| `-word`, `-"a phrase"` | Leave out notes with the word or phrase |

## Run commands

The palette also runs commands. Type part of a name and press <kbd>Enter</kbd>.

- **New note**, **New category**
- **Find in note**, **Insert image**, **Swap Notes and Transcript**, **Show note history**, **Move note to Trash**
- **Start or stop recording**
- **Toggle assistant**, **New conversation with Cilica**, **Toggle sidebar**
- **Open graph**, **Open Saved people**, **Open Scheduled tasks**, **Open Cilica activity**, **Open Trash**
- **Open settings**, **Show keyboard shortcuts**

Commands that act on a note appear only while a note is open. You can also jump to any settings page by typing its name, for example `import`.

## Ask Cilica from search

When search is not enough, press <kbd>Cmd</kbd>+<kbd>Enter</kbd> (<kbd>Ctrl</kbd>+<kbd>Enter</kbd> on Windows and Linux), or choose the **Ask Cilica about** row. Cilica opens with your words in its message box. Nothing is sent until you press <kbd>Enter</kbd> there, so you can finish the question first. See [Ask Cilica](/docs/using/ask-cilica/).

## Find within one note

To search inside the open note, press <kbd>Cmd</kbd>+<kbd>F</kbd>, or <kbd>Ctrl</kbd>+<kbd>F</kbd> on Windows and Linux.

- <kbd>Enter</kbd> goes to the next match and <kbd>Shift</kbd>+<kbd>Enter</kbd> to the previous one.
- <kbd>Esc</kbd> closes the bar.
- Matching ignores capitals. There is no replace.

On the **Transcript** panel, the same shortcut searches the transcript.

## Find another word

Cilica includes a thesaurus that works offline. There is no command for it. It appears when you select text in a note.

1. Select a word or short phrase in a note.
2. Look under the buttons of the format bar for **Replace with**.
3. Choose a word to swap it in.

Cilica matches the form of what you selected: "Happy" becomes "Glad", and "walked" becomes "strolled". Up to 12 words are offered, closest first.

The selection must be plain text in one paragraph, at most 4 words and 40 characters. If a word has no synonyms, nothing is shown.

The thesaurus is built into the app and never uses the network. It uses the ABC Thesaurus, licensed CC BY-SA 4.0, with word forms from Open English WordNet.

## Text in images

On macOS, Cilica reads the words in the images in your notes so that search can find them. This happens on your computer and nothing is sent anywhere. Turn it off with **Find text in images** in **Settings › General**.

## Related

- [Ask Cilica](/docs/using/ask-cilica/)
- [Keyboard shortcuts](/docs/using/keyboard-shortcuts/)
- [Links, tags and properties](/docs/using/links-tags-properties/)
- [Organise your notes](/docs/using/organise/)

<!-- CHECK: Whether the "Ask Cilica about" row shows in the web editor is unverified (it is not gated in code, but the assistant is desktop only). The page does not mention the web editor. -->
<!-- CHECK: "Search ignores accents" is based on the FTS tokenizer setting (remove_diacritics). Confirm it holds for title matches in the palette as well. -->
<!-- CHECK: The example "meetings with Sam last week about pricing" is composed from documented filters; "about" is assumed to be searched as a plain word. Confirm the reading. -->
<!-- CHECK: `in:"Product ideas"` quoting form is inferred from "values with spaces go in quotes". Confirm the exact form. -->
<!-- CHECK: The thesaurus credit (ABC Thesaurus, CC BY-SA 4.0; Open English WordNet) is from the inventory. Confirm the attribution wording the licence requires. -->
<!-- CHECK: Result group limits (for example up to 8 title matches, 5 text matches, 4 transcript matches) are left out to keep the table short. -->
