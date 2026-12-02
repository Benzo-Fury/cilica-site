---
title: Markdown reference
description: Every piece of Markdown the Cilica editor supports, with the syntax to type, short examples, limits, and what is not supported.
---

Cilica's editor formats Markdown as you type it, so you see the result and not the symbols. This page lists everything the editor supports, the limits, and what it leaves out.

## Syntax at a glance

| Element | Type this | Notes |
| --- | --- | --- |
| Heading | `# ` to `###### ` | Six levels. Type the hashes, then a space. |
| Bold | `**text**` | |
| Italic | `*text*` | |
| Strikethrough | `~~text~~` | |
| Inline code | `` `code` `` | Spelling is not checked inside code. |
| Superscript | `x^2^` | |
| Subscript | `H~2~O` | |
| Bullet list | `- `, `* ` or `+ ` | |
| Numbered list | `1. ` | |
| Task list | `[ ] ` or `[x] ` at the start of a bullet | Tasks can be nested. |
| Quote | `> ` | |
| Code block | Three backticks | Add a language name after the backticks for syntax colouring. |
| Horizontal rule | `---` | |
| Link | Paste or type an address | See [Links](#links). |
| Link to a note | `[[Title]]` | See [Links, tags and properties](/docs/using/links-tags-properties/). |
| Tag | `#tag` | See [Links, tags and properties](/docs/using/links-tags-properties/). |
| Image | Paste, drop or insert | See [Images](#images). |
| Table | Paste Markdown | See [Tables](#tables). |

## Format selected text

Select some text and a format bar appears under it. It has buttons for bold, italic, strikethrough, superscript, subscript, inline code, **Heading 1**, **Heading 2**, **Quote** and **Link**. The bar does not appear inside code.

| Format | macOS | Windows and Linux |
| --- | --- | --- |
| Bold | <kbd>Cmd</kbd>+<kbd>B</kbd> | <kbd>Ctrl</kbd>+<kbd>B</kbd> |
| Italic | <kbd>Cmd</kbd>+<kbd>I</kbd> | <kbd>Ctrl</kbd>+<kbd>I</kbd> |
| Strikethrough | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> |
| Superscript | <kbd>Cmd</kbd>+<kbd>.</kbd> | <kbd>Ctrl</kbd>+<kbd>.</kbd> |
| Subscript | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>,</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>,</kbd> |
| Heading 1 | <kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>1</kbd> | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>1</kbd> |
| Heading 2 | <kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>2</kbd> | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>2</kbd> |
| Quote | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> |

## Paste Markdown

Paste plain text that looks like Markdown and Cilica inserts it formatted. This covers headings, code fences, tasks, lists, quotes, table rows, rules, bold, links, images, inline code and strikethrough.

Pasted text stays as it is when the clipboard also holds formatted text from another app, and when you paste inside a code block.

## Headings

```text
# Heading 1
## Heading 2
### Heading 3
```

All six levels work. Cilica treats the text from one heading to the next as a section, for example when it marks the part of a note the assistant is working on.

## Lists and task lists

```text
- Bread
- Milk

1. Mix
2. Bake

- [ ] Book flights
- [x] Renew passport
```

To make a task list, start a bullet and type `[ ] ` or `[x] ` at the beginning of the item. Click a checkbox to tick it. Tasks can be nested under other tasks.

## Tables

```text
| Item | Cost |
| --- | --- |
| Train | 42 |
| Hotel | 180 |
```

Tables have limits:

- There is no button or menu for inserting a table, or for adding and removing rows and columns. Tables arrive when you paste Markdown, import notes or ask Cilica to write one.
- Columns cannot be resized.

## Code blocks

Type three backticks to start a code block. To colour the code, name the language straight after the backticks:

````text
```python
print("hello")
```
````

There is no language menu. The language comes from the name you type. Spelling is not checked inside code blocks.

## Superscript and subscript

```text
x^2^
H~2~O
```

Wrap text in `^` for superscript and in single `~` for subscript. Two tildes, `~~like this~~`, still mean strikethrough. If the raised or lowered text contains a space, Cilica stores it as `<sup>` or `<sub>` in the Markdown.

## Links

- Type or paste a web address and it becomes a link.
- To link existing text, select it and choose **Link** in the format bar. Type or paste the address under **Link address**, then choose **Apply link**.
- To change or remove a link, select it and choose **Edit link**, then **Remove link**.

Cilica tidies what you enter. A bare domain such as `example.com` gets `https://` in front, and an email address becomes a `mailto:` link.

Links to other notes use double square brackets. See [Links, tags and properties](/docs/using/links-tags-properties/).

## Images

Images are the only kind of attachment a note can hold.

### Add an image

- Paste an image.
- Drop image files onto the note.
- Choose **Insert image…** from the note's **More** menu, or press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> on Windows and Linux).

If you paste text that contains an image from the web, Cilica downloads the image once and keeps its own copy.

### Formats and limits

| What | Detail |
| --- | --- |
| Kept as they are | PNG, JPEG, GIF, WebP, AVIF, BMP |
| Converted | TIFF becomes PNG. HEIC becomes JPEG, on macOS only. |
| Refused | SVG, and any file that is not an image |
| Largest file | 40 MB |
| Largest picture | 100 megapixels, or 20,000 pixels on a side |
| Smallest display width | 48 pixels |

To make large images smaller as you add them, turn on **Shrink large images** in **Settings › General**. It resizes images wider or taller than 2560 pixels. Animated GIFs are kept as they are.

### Work with an image

Select an image to show its toolbar.

- **Align left**, **Centre** or **Align right**.
- **Add caption** puts a line of text under the picture.
- **Alt text** describes the image for screen readers.
- **View image** opens it large. Double-clicking does the same.
- **More** holds **Copy image**, **Save image as…**, a command to show the file in your file manager, **Replace…** and **Delete image**.

Drag an edge or corner to resize. Drag the grip to move the image, or press <kbd>Option</kbd>+<kbd>Up</kbd> and <kbd>Option</kbd>+<kbd>Down</kbd> (<kbd>Alt</kbd>+<kbd>Up</kbd> and <kbd>Alt</kbd>+<kbd>Down</kbd> on Windows and Linux).

### How images are stored

Image files are kept in the `attachments/` folder inside Cilica's data folder. In the Markdown, an image looks like this:

```text
![A harbour at dusk|center|400](attachments/3f2a9c.png "Lisbon, day one")
```

The alt text comes first. Placement (`center` or `right`; left is the default and is not written) and width follow it, separated by `|`. The caption is the quoted title at the end.

### Images from the web

Cilica does not load images from the web when it shows a note, so other sites cannot see when you open it. An image that still points to a web address shows a "Web image not shown" card. Choose **Save a copy** to download it into the note.

## What is not supported

These are not part of the editor:

- Underline. Markdown has no underline.
- Highlight (`==text==`).
- Callouts.
- Maths.
- Footnotes.
- Slash commands.
- A menu for building tables.
- Attachments other than images, such as PDFs or audio files.
- Showing the full text of another note inside a note. An embed shows a short preview. See [Links, tags and properties](/docs/using/links-tags-properties/).

When you import notes that use highlights or callouts, Cilica converts them to bold text. See [Import from other apps](/docs/using/import/).

## Related

- [Links, tags and properties](/docs/using/links-tags-properties/)
- [Keyboard shortcuts](/docs/using/keyboard-shortcuts/)
- [Export and back up](/docs/using/export-and-backup/)

<!-- CHECK: How you open an external link from the editor. Clicking a link in the editor does not open it (openOnClick is false) and no other way was found. The page does not say how to follow a link. -->
<!-- CHECK: Code blocks with no language named. lowlight may guess a language (defaultLanguage: null). Unverified, so the page only says the language comes from the name you type. -->
<!-- CHECK: Whether the text inside existing table cells can be edited. The inventory says there is no UI to insert or edit tables; the page only says there is no way to add or remove rows and columns. -->
<!-- CHECK: Heading shortcuts for levels 3 to 6 and the other default list and code-block shortcuts are unverified, so only Heading 1 and 2 are listed. -->
<!-- CHECK: Whether pasting images works in the web editor is unverified. "Insert image…" is desktop only. The page does not mention the web editor. -->
<!-- CHECK: Known limit from docs/spec.md, not re-tested: bold or italic around a note link (**[[Title]]**) keeps the link but drops the emphasis on save. Left out. -->
<!-- CHECK: The image Markdown example uses an invented file name and caption for illustration (real files are named by content hash). -->
<!-- CHECK: "Callouts become bold" on import is from the Markdown importer ("**Warning: Title**"); "==highlight== becomes bold" likewise. Confirm the sentence in "What is not supported". -->
