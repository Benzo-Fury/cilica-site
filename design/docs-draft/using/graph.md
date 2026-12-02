---
title: Graph view
description: See your notes, people and tags as a map of links, find your way around it, and replay how your notes grew over time.
---

The graph draws your notes as dots and the links between them as lines. Use it to see how notes cluster, to spot notes that nothing links to, and to move between related notes.

There are two graphs. The full graph shows everything. A small one under each note, in **Connections**, shows only that note's neighbours.

## Open the graph

Do one of these:

- Press <kbd>Cmd</kbd>+<kbd>G</kbd>, or <kbd>Ctrl</kbd>+<kbd>G</kbd> on Windows and Linux.
- Choose **Graph** at the bottom of the sidebar.
- Run **Open graph** from the command palette.
- Click a `#tag` in a note. The graph opens focused on that tag.

If you have no links yet, the graph says so. Type `[[` in a note to link it to another. See [Links, tags and properties](/docs/using/links-tags-properties/).

## What the graph shows

The **Key** explains each kind of dot and line, with a count beside each one.

| In the key | What it is |
| --- | --- |
| Notes | Your notes. When you colour by category, each category has its own entry, and notes without one are under **No category**. |
| **People** | Saved people. |
| **Tags** | Tags used in your notes. |
| **Not created yet** | Titles that a note links to, where no note has that title yet. |
| **Link** | A link from one note to another. |
| **Heard in a meeting** | A dotted line that connects a meeting to a person who spoke in it. |

## Choose what to show

Open **Graph options** to change what is drawn.

| Option | Default | What it does |
| --- | --- | --- |
| **People** | On | Shows Saved people. |
| **Tags** | Off | Shows tags. |
| **Notes not created yet** | On | Shows titles that are linked but have no note. |
| **Colour by** | **Type** | Colours dots by kind. Choose **Category** to colour notes by their category instead. |

## Find something in the graph

Type in **Find in graph** at the top. The graph shows how many dots match. Press <kbd>Enter</kbd> to centre the first match, or <kbd>Esc</kbd> to clear the box.

## Move around

| To | Do this |
| --- | --- |
| Pan | Press the arrow keys |
| Zoom | Pinch, or hold <kbd>Cmd</kbd> (<kbd>Ctrl</kbd> on Windows and Linux) and scroll. You can also press <kbd>+</kbd> or <kbd>-</kbd>, or use **Zoom in** and **Zoom out**. |
| Fit everything in the window | Press <kbd>0</kbd>, or choose **Fit to window** |
| See a dot's neighbours | Hold the pointer over it |
| Rearrange | Drag a dot |

## Open things from the graph

Click a dot:

- A note opens.
- A title that is not created yet becomes a new note, with no category.
- A person opens **Saved people**.
- A tag is put into **Find in graph** and centred.

## Replay how your notes grew

Choose **Replay how your notes grew**. The graph starts empty and adds your notes in the order you created them, showing each one's creation date as it goes. Choose **Stop replay** to end it.

## The graph under each note

Under a note's text, **Connections** shows a small graph of the notes around it. It appears once the note has a link, a tag or a mention. When the window is wide and Cilica's panel is closed, it sits beside the note instead.

- Set **How far out** to **1 step** for direct neighbours, or **2 steps** to include their neighbours too.
- Click a dot to open that note or person, to create a note that does not exist yet, or to open the full graph on a tag.
- Choose **Open in graph** to see the note in the full graph.

Below the small graph, **Linked mentions** and **Unlinked mentions** list the notes that link to or mention this one. See [Links, tags and properties](/docs/using/links-tags-properties/).

## Related

- [Links, tags and properties](/docs/using/links-tags-properties/)
- [Speakers and people](/docs/using/speakers-and-people/)
- [Search your notes](/docs/using/search/)

<!-- CHECK: The brief asks for a "note map". Nothing by that name exists in the app. The small graph in Connections is the closest thing and is documented here as "The graph under each note". -->
<!-- CHECK: Whether "Open in graph" centres or highlights the note you came from is not confirmed; the page only says you see the note in the full graph. -->
