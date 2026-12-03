---
title: "Links, tags and properties"
description: "Link notes with double square brackets, embed one note in another, tag notes, and use the hidden YAML properties Cilica reads."
---

Links, tags and properties connect your notes to each other. This page covers how to write each one, what Cilica suggests for you, and what happens to links when a note is renamed.

## Link to a note

Type `[[` in a note. A list called **Link to a note** opens with up to eight matching notes, followed by Saved people.

1. Type part of a title to narrow the list.
2. Move with <kbd>Up</kbd> and <kbd>Down</kbd>.
3. Press <kbd>Enter</kbd> or <kbd>Tab</kbd> to insert the link. Press <kbd>Esc</kbd> to close the list.

To show different words from the title, type `|` and the words you want before you finish: `[[Launch plan|the plan]]`.

If no note has the title you typed, the list offers to link it anyway, marked "Not created yet". You can also type the closing `]]` yourself, or paste text that contains a link.

### Link forms

| You write | What it does |
| --- | --- |
| `[[Title]]` | Links to the note called "Title". |
| `[[Title\|shown text]]` | Links to "Title" and shows other words. |
| `[[Title#Heading]]` | Links to a heading in the note. It is shown as "Title › Heading". |
| `[[Title#^block]]` | A block link from Obsidian. Cilica counts it as a link to the note. |
| `[[folder/Title.md]]` | Links to "Title". This form is common in notes that come from other apps. |
| `[text](Title.md)` | A Markdown link to a note. |
| `![[Title]]` | Embeds the note. See [Embed a note](#embed-a-note). |

Links inside code and inside Obsidian-style `%%comments%%` do not count as links.

### Use a link

Click a link and one of three things happens:

- If the note exists, it opens.
- If the title belongs to a Saved person, **Saved people** opens.
- If nothing has that title, Cilica creates a note with it, in the same category as the note you are in. Hover a link like this and it says the note is not created yet.

To edit a link, press <kbd>Backspace</kbd> straight after it. The link turns back into plain `[[…]]` text. Moving into a link with the arrow keys does the same.

## Embed a note

Write `![[Title]]` to embed a note. An embed shows a link to the note followed by a short preview of its text. It does not show the whole note.

## Let Cilica suggest links

### As you type

When you finish typing the title of a note that already exists, a small pill appears under the words: "Link to {Title}". Press <kbd>Tab</kbd> or click it to turn the words into a link. Carry on typing, move the cursor or press <kbd>Esc</kbd> to dismiss it.

The pill only appears for text you type, never for pasted text. It works for titles of three characters or more and up to six words, and it also matches plurals, possessives and a note's `aliases`. One-word everyday titles are offered only when they look intended, for example when capitalised in the middle of a sentence.

If you ignore the pill for the same title a few times, Cilica stops offering that title.

### When you open a note

Up to three suggested links appear as pills beside the note's date and category. Hover one to see why it was suggested, for example because the other note is named in this one, or already links here.

- Accept a suggestion and Cilica records the link in the note's `related` property. The text of your note is not changed.
- Dismiss it with **Not related** and Cilica records the title in the `unrelated` property, so it is not suggested again.

Suggested link pills appear in the desktop app only. The [web editor](/docs/using/web-editor/) shows **Connections** but not these pills.

## See what links to a note

There is no page called backlinks. Look under the note for **Connections**, which appears once a note has a link, tag or mention.

- **Linked mentions** lists every note that links to this one, with the sentence around the link.
- **Unlinked mentions** lists notes that mention this note's title in plain text. It is folded by default. Choose **Link** on a row to turn the first plain mention into a link.
- A small graph shows the note's neighbours. Set **How far out** to **1 step** or **2 steps**, or choose **Open in graph** for the full view.

See [Graph view](/docs/using/graph/).

## What happens when you rename a note

When you rename a note, Cilica rewrites links to it in your other notes, so `[[Old title]]` becomes `[[New title]]`. Embeds are rewritten too. A heading after `#` and the shown text after `|` are kept.

Two exceptions:

- Links inside code blocks and inside `%%comments%%` are left alone.
- Nothing is rewritten if another note still has the old title, because those links may be meant for it.

## Tags

Type `#` and a word to make a tag: `#pricing`.

| Rule | Example |
| --- | --- |
| Letters, digits, `_`, `-` and `/` are allowed. | `#q3-plan` |
| Use `/` for nested tags. | `#area/topic` |
| A tag cannot be all digits. | `#123` is not a tag |
| A tag must follow a space or start a line. | `issue#12` is not a tag |

Tags stay as plain text in your Markdown. Cilica styles them and leaves them out of the spelling check.

- <kbd>Cmd</kbd>-click a tag (<kbd>Ctrl</kbd>-click on Windows and Linux) to open the graph focused on it.
- Search by tag with `#pricing` or `tag:pricing` in the command palette. See [Search your notes](/docs/using/search/).

There is no separate tag list or tag manager.

## Properties

A note can start with a YAML block, also called front matter. It sits at the very top of the note's Markdown between two `---` lines:

```yaml
---
aliases: [Q3 plan, Autumn launch]
description: The plan for the autumn release.
status: draft
---
```

The editor never shows this block, and saving a note keeps it. You see it when you export the note or copy it as Markdown, and notes you import can bring one with them.

Cilica reads and writes four keys:

| Key | What it holds |
| --- | --- |
| `related` | Links you accepted from suggestions. They count like links in the text. |
| `unrelated` | Titles of suggestions you turned down. |
| `aliases` | Other names for the note. Link suggestions match them like the title. |
| `description` | A one-line description of the note. |

Every other key is kept exactly as written. In the example above, `status` is left alone.

> **Note:** Because the editor hides the block, you cannot type properties into a note directly. Pasting a `---` block into the editor does not add properties either: it becomes a horizontal rule and text. Properties arrive with notes you import, including Markdown pasted on the **Import** page, and when you accept or dismiss a suggested link. Cilica, the assistant, keeps them when it edits a note.

## Related

- [Markdown reference](/docs/using/markdown/)
- [Graph view](/docs/using/graph/)
- [Search your notes](/docs/using/search/)
- [Organise your notes](/docs/using/organise/)
