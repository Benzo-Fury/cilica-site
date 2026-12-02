# Docs components: syntax for writers

The docs renderer turns some plain Markdown into components by itself, and offers block components you place with a `:::name` fence. Use the exact syntax below; the parser is strict.

## Automatic (write plain Markdown, do nothing special)
- A numbered list becomes a step rail. One action per step.
- `> **Note:**`, `> **Tip:**`, `> **Warning:**` blockquotes become callouts with a pixel icon.
- `bash` code blocks become a terminal with a copy button; other code blocks get a label and a copy button.
- Tables become a framed table; `<kbd>` renders as a keycap.
- A final `## Related` section with a bullet list of links becomes link cards. Keep it a plain bullet list of links.
- Every page gets its header scene, an "On this page" list, and previous/next links.

## Block components
A block starts with a line `:::name` (optionally followed by one space and arguments), ends with a line that is exactly `:::`, and must have a blank line before and after it. Blocks do not nest. Never put a block inside a list, table or blockquote.

Pixel art names you may use wherever `art=` or an art name is accepted: `lock`, `key`, `laptop`, `note`, `person`, `server`, `sync`, `link`, `together`, `browser`, `passkey`, `gateway` (a speech bubble with a spark, for Cilica the assistant), `mic`, `clock`, `dashboard`, `plug`, `backup`, `mail`, `check`, `search`, `graph`, `palette`, `book`.

### cards — a grid of linked cards
For "choose your path" moments and overviews. 2 to 6 items. Each item is one line: a Markdown link, optional `{art=name}`, a colon, then one sentence.

```
:::cards
- [Just this computer](/docs/using/accounts-and-servers/) {art=laptop}: Notes stay here. Nothing to sign in to.
- [Your own server](/docs/self-hosting/overview/) {art=server}: Sync through a machine you run.
:::
```

### columns — two columns side by side
Two chunks of Markdown separated by a line `---`. Each chunk should start with a `###` heading. Optional arguments `left=name right=name` put a pixel art beside each heading. Use for "on this computer / in the cloud", "what the server holds / what stays sealed", "works in the browser / needs the desktop app".

```
:::columns left=server right=lock
### What the server holds
- Accounts and email addresses

---

### What stays sealed
- Notes and their titles
:::
```

### flow — things joined by arrows
Shows where data goes. Lines alternate: a node line `art | Title | Subtitle`, then a wire line starting with `>` and a short label. 2 to 4 nodes. Add `sealed` after a wire label, separated by ` | `, when what travels is encrypted (it draws a padlock).

```
:::flow
laptop | Your computer | Holds the keys
> Encrypted here | sealed
server | Your server | Holds no keys
> Stored as it arrived
backup | PostgreSQL and files | On your disk or S3
:::
```

### guards — Cilica's safety tiers
Only for the four tiers of what Cilica may do. Each line: `kind | Title | One sentence`, where kind is one of `free`, `undo`, `review`, `confirm` in that order. Each kind draws its own small mock (nothing, an Undo toast, a diff card, a confirm card).

```
:::guards
free | Reading | Cilica reads and searches your notes without asking.
undo | Adding | New notes and additions happen straight away, with Undo.
review | Editing | Edits wait as a card you accept or reject, piece by piece.
confirm | Deleting | Deleting always asks first. This can't be turned off.
:::
```

### diff — an edit card as the app shows it
A small mock of Cilica's edit card. First line `title: …` (the note's title). Then lines starting with `- ` (removed), `+ ` (added) or two spaces (unchanged). Keep it to 3 to 6 lines. Use real-looking note text, never lorem ipsum.

```
:::diff
title: Roadmap review
  Ship the import fix before the beta.
- Ask Sam about pricing.
+ Ask Sam about pricing by Friday.
:::
```

### transcript — a few lines of a meeting transcript
Each line `Name: what they said`. 3 to 5 lines, 2 to 4 speakers. Speakers get the app's speaker colours. Use `Person 2` for an unnamed speaker when showing naming.

```
:::transcript
Maya: Let's ship the import fix before the beta.
Person 2: I can have it ready on Thursday.
Maya: Good. Sam, can you check pricing by Friday?
:::
```

### qa — questions that fold open
The body is a series of `### Question?` headings, each followed by its answer as normal Markdown. Use on FAQ-style pages and for the question-and-answer recording page.

```
:::qa
### Does a bot join my call?
No. Cilica records on your own computer.

### Is audio kept?
For 30 days by default.
:::
```

### art — one pixel illustration
`:::art name` on one line, then `:::`. Optional caption as the body (one line). Use sparingly, at most once per page, where a picture helps the opening.

```
:::art server
:::
```

### themes — the theme gallery (appearance page only)
No body. Draws every theme as a card in its own colours, in the two shelves, and lets the reader try one on the page. Place it once, right after the paragraph that introduces themes. Keep the written descriptions of each theme after it.

```
:::themes
:::
```

### swearjar — the swear jar (small-touches page only)
No body. A small jar the reader can drop a coin into. Place it once, in the swear jar section.

```
:::swearjar
:::
```

## Rules
- Components add to the page; they never replace facts. If a component shows a list (for example `columns`), do not also repeat the same list as prose right next to it.
- Do not change any fact, label, command or number while adding components. Do not remove CHECK comments.
- Do not add components to reference pages that are mostly tables (configuration, settings) beyond what is automatic.
- Most pages should get zero to two block components. Use them where they make the page clearer, not for decoration.
