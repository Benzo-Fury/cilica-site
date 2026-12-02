# Cilica docs: writing rules (every writer follows these)

You are writing public documentation pages for cilica.si/docs as Markdown files. They will be published as-is after review, so write finished pages, not notes.

## Facts
- Use ONLY facts from the inventory file you were given and from the source repos (read the code or docs to confirm anything you are unsure of). The inventory marks some things UNVERIFIED: do not state those as fact. Leave them out, or word around them, and add a line `<!-- CHECK: what needs confirming -->` at the bottom of the page so the editor can collect them.
- Quote UI labels, commands, routes, setting names and environment variables exactly as they are in the product.
- Never invent screenshots, numbers, benchmarks, version minimums, URLs or features. No placeholder images.
- Do not document: the Claude Code bridge, anything the inventory lists as internal, experimental or unfinished, or plan features that do nothing (the `backup` feature).
- The desktop app is open source (AGPL-3.0). The server is source-available under the Cilica Server License: NEVER call the server "open source".
- Notes are stored in a local SQLite database with Markdown export; do not say notes are plain files on disk.
- Be plain about the three opt-in features where content passes through a server in the clear (the server's AI gateway, cloud transcription through the server, tasks run on the server). Never write "the server can never read your notes" without that exception.
- The assistant is called "Cilica". Do not call it "AI" or "the AI" (the Settings section named "AI" keeps its real name).
- Server repo URL to use: https://github.com/Benzo-Fury/cilica-server . App repo: https://github.com/Benzo-Fury/cilica . There are no published Docker images or binaries of the server: installs build from a checkout.

## Voice
- British English (organisation, colour, licence as a noun). Sentence case for every heading. Second person ("you"). Plain verbs. Short sentences.
- No emoji. No exclamation marks. No "simply", "just", "easy", "powerful", "seamless". No em dashes; use a full stop, comma or colon.
- Errors and warnings say what went wrong and what to do next.
- Page titles are tasks ("Record a meeting") for how-to pages and nouns ("Security model") for concept and reference pages.

## Format
- One file per page. Start with YAML front matter exactly like:
  ---
  title: Record a meeting
  description: One sentence, under 160 characters, saying what the page helps you do.
  ---
- Then a one or two sentence opening paragraph (no heading before it, do not repeat the title as an H1).
- Use `##` for sections and `###` under them. No deeper levels.
- Numbered lists for steps, one action per step. Tables for reference material (settings, variables, shortcuts, limits).
- Fenced code blocks with a language (`bash`, `ini`, `yaml`, `nginx`, `json`, `text`). One command per line; no leading `$`.
- Keys as `<kbd>Cmd</kbd>+<kbd>K</kbd>`; when Mac and Windows/Linux differ, give both ("<kbd>Cmd</kbd>+<kbd>K</kbd>, or <kbd>Ctrl</kbd>+<kbd>K</kbd> on Windows and Linux").
- Callouts are blockquotes that start with a bold label, only these three: `> **Note:**`, `> **Tip:**`, `> **Warning:**`. Use Warning only for data loss and security.
- Link to other docs pages with absolute paths: `/docs/using/<slug>/` and `/docs/self-hosting/<slug>/`, using the slugs in your brief (other writers are writing the pages you do not own; link to them by slug).
- End a page with a `## Related` list of 2 to 4 links when there are natural next pages.
- Length: as long as the subject needs. Reference pages should be complete; how-to pages are usually 250 to 700 words.

## All page slugs (for cross-links)
Using Cilica (`/docs/using/…`): install, first-note, where-notes-live, concepts, markdown, links-tags-properties, organise, search, graph, import, export-and-backup, ask-cilica, review-and-undo, models-and-keys, scheduled-tasks, record-a-meeting, how-recording-works, transcription, speakers-and-people, summaries, appearance, home, keyboard-shortcuts, small-touches, settings, accounts-and-servers, encryption-and-unlocking, share-a-note, web-editor, privacy, troubleshooting, faq, get-help
Self-hosting (`/docs/self-hosting/…`): overview, requirements, licence, quick-start, single-binary, reverse-proxy, first-run, optional-parts, email, sign-up-and-plans, providers, configuration, settings, admin-dashboard, management-api, upgrade, backup-and-restore, master-key, scaling, logs-and-health, security-model, troubleshooting

## Extra rules for the "Using Cilica" pages
- Source: /private/tmp/claude-501/-Users-neo-Documents-Projects-Cilica/c40b370f-8027-42cd-bd07-b9c26d04b6d5/scratchpad/app-inventory.md (about 4,200 lines; read its header and every section relevant to your pages in full, and grep it for the rest). The app repo is /Users/neo/Documents/Projects/Cilica if you need to confirm something in code.
- Where the inventory marks SPEC MISMATCH, document what the code does. Where it marks COPY ISSUE, do not quote the faulty string: describe the control in your own words and add a CHECK comment. Where it marks FLAG/UNFINISHED or UNVERIFIED, leave the thing out and add a CHECK comment.
- Platforms: Cilica runs on macOS 14.4 or later on Apple silicon, Windows and Linux, and all three are tested. Write for macOS, giving Windows/Linux key names alongside Mac ones, and say where a platform works differently.
- Do not state plan names, prices or allowances for Cilica Cloud. Say that what an account includes comes from its server.
- The account, sync, sharing and web editor features are new; describe them as they work in the code.
- Do not document features that do not exist (the inventory says there are no slash commands, templates, pinning, nested categories, summary templates, floating recording pill, or holiday easter eggs). If a slug in your brief turns out to have little real content, write a shorter honest page rather than padding it.
