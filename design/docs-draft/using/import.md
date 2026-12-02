---
title: Import from other apps
description: Bring notes, meetings and transcripts into Cilica from 46 other apps or from plain files, and see what comes across for each.
---

Cilica imports notes, meetings and transcripts from 46 other apps, and from plain files for everything else. Before anything is imported, Cilica shows a preview of what it found and what it will leave out.

Importing is part of the desktop app. It is not available in the web editor.

## Start an import

1. Open **Settings** and choose **Import**, under **Your data**.
2. Under **Import from**, choose the app. Apps marked **Found** have data on this computer.
3. If the app has more than one way in, pick one under **How to import**. Follow the numbered steps shown for it.
4. Give Cilica the data: choose a location it found, drop or choose your export files, save an API key, or paste text.
5. Check the preview, titled **Ready to import**.
6. Choose **Import**.

You can also import during first-run setup, in the step called **Bring your notes**. It offers the apps Cilica found on your computer.

### The four ways in

| Way | How it works |
| --- | --- |
| From this computer | Cilica reads the other app's data where it is. It changes nothing in it. Available for Obsidian, Apple Notes, Anarlog and Meetily. |
| Files | You export from the other app, then drop the files, folder or zip onto the page, or choose them. A zip does not need unzipping first. |
| API key | You paste an API key from the other app. Cilica checks the key, saves it in your keychain, and lists what is in your account before anything is imported. |
| Paste | You copy the text of a note or transcript and paste it in. Lines such as `Sam: Hello` or `Sam  0:03` become a transcript with speakers. |

Files and apps on your computer are read locally. Cilica contacts another app's servers only when you give it that app's API key. A key that fails its check is never saved, and you can remove a saved key from the same page.

### Check the preview

The preview shows:

- How many notes, meetings, transcripts and images were found, and the range of dates.
- **What comes across**, such as summary, transcript, speakers and timestamps.
- **Not imported**, a list of what will be left out. Hover an item to see why.
- How many notes are already in Cilica and will be skipped.
- The most recent few items, so you can see that they read correctly.

It also asks two questions:

- **Where notes go**: **Keep folders as categories**, one category called "From {app}", or **No category**. A folder inside a folder becomes one category named "Parent / Child", because categories do not nest.
- **Which of these is you?** This appears when transcripts name their speakers. Pick your name and your lines are labelled "You", as in meetings that Cilica records.

### While it runs

Imports run in the background, and you can leave the page. Progress is listed under **Importing**. Choose **Stop** to end an import. Notes already imported stay.

When it finishes, a message says how many notes were imported, how many were already here and how many could not be read.

## Undo an import

The message shown when an import finishes has an **Undo** button. Choose it, then confirm with **Move to Trash**. The imported notes move to Trash, where they stay for 30 days.

The message is shown for only a few seconds, and undo works only until you quit Cilica. After that, find the notes by searching for where they came from, for example `from:notion`, then select them and move them to Trash. See [Search your notes](/docs/using/search/).

## Import again

You can run the same import more than once.

- A note that is already in Cilica is skipped, even if it has changed in the other app since. Changes are not merged in.
- A note that you deleted, or that is in Trash, is imported again as a new note.

## Notes apps

There are 13 notes apps.

| App | How to import | What comes across | Not imported |
| --- | --- | --- | --- |
| Obsidian | From this computer, or choose the vault folder or a zip of it | Notes, folders as categories, tags and properties, images, dates. `[[Links]]` are kept as written, and Cilica reads them as links. | Canvases, Bases, Excalidraw drawings, themes, plugins and settings, PDFs and other files. Dataview queries are kept as code blocks and are not run. An embedded note shows as its name. |
| Apple Notes | **Read Apple Notes** on a Mac, or a Markdown export from Notes | Notes, folders as categories, images, dates | Locked notes, scans, drawings, PDFs and audio. Notes in Recently Deleted. |
| Notion | The export zip, as **Markdown & CSV** with subpages and folders included | Pages, the page hierarchy as categories, images. Each database row becomes its own note. | Table and board views, comments, page history |
| Evernote | One `.enex` export per notebook | Notes, notebooks as categories, tags, images, checklists, dates. The source address becomes a property. | Encrypted text, PDFs and other files, reminders |
| Bear | A backup (`.bear2bk`), or a Markdown or TextBundle export | Notes, tags, images, dates | Notes in Bear's Trash |
| Logseq | The graph folder. For a database graph, export as standard Markdown first. | Pages, journals with their dates in a "Journals" category, properties, images | Whiteboards. Block references become "(block reference)". Queries are kept as text. |
| Google Keep | The zip from Google Takeout | Notes, checklists, labels, images, dates. Archived notes get the tag "archived". | Reminders, colours, notes in Keep's Trash |
| Google Docs | Documents downloaded as Markdown or Word, or a Takeout of Drive | Documents, headings and lists, transcripts inside them | |
| OneNote | Pages exported as Word documents, or paste | Pages, headings and lists | Handwriting and free placement of text |
| Craft | A Markdown or TextBundle export | Documents, images | |
| Reflect | The Markdown export zip | Notes, daily notes. `[[Links]]` are kept as written. | |
| Joplin | The "MD - Markdown + Front Matter" export folder | Notes, notebooks as categories, tags, images, dates | |
| Mem | The Markdown export | Notes. Mem writes everything into one file, so it arrives as one long note. | |

Tags from other apps stay in the text as `#tags`. Reading Apple Notes directly works only on a Mac, and macOS asks whether Cilica may control Notes. If you said no before, turn Notes on for Cilica under **System Settings › Privacy & Security › Automation**.

## Meeting note takers

There are 27 meeting note takers. None of them brings its audio or video. Recordings stay in the other app, and Cilica imports the words.

Where a row lists an API key, the plan needed is the one Cilica shows on the Import page. It comes from the other app and can change.

| App | How to import | What comes across |
| --- | --- | --- |
| Granola | API key (Business and Enterprise plans), the CSV export, or paste | Summary, your notes, transcript, speakers, timestamps, first folder. Notes without a summary are left out of Granola's CSV and API. Paste those. |
| Anarlog (formerly Hyprnote) | From this computer, or a Markdown export | Summary, your notes, transcript, named speakers, timestamps, folders, attendees. Chats with Anarlog's assistant are not imported. |
| Meetily | From this computer, or exported Markdown or Word files | Summary, your notes, transcript with "You" and "Others", timestamps |
| Fireflies | API key (every plan), or downloaded files | Summary, action items, transcript, speakers, timestamps, attendees |
| Fathom | API key (every plan), or paste | Summary, action items, transcript, speakers, timestamps, attendees |
| Otter | Exported TXT or DOCX files, or API key (Enterprise workspaces) | Transcript, speakers, timestamps. A summary you export separately arrives as its own note. |
| tl;dv | API key (Pro, Business and Enterprise plans), or paste | Notes, transcript, speakers, timestamps, attendees |
| Circleback | API key (every plan) | Notes, your notes, action items, transcript, speakers, timestamps, tags |
| MeetGeek | API key | Summary, insights, transcript, speakers |
| Jamie | API key (Pro, Team and Enterprise plans), or paste | Summary, your notes, tasks, transcript, speakers, tags. Jamie's transcripts have no timestamps, so lines are shown in order without times. |
| Limitless | API key, or a data export | Outline, transcript, speakers, timestamps. Rewind's screen history is not imported. |
| Read AI | Downloaded recap and transcript files, or paste | Summary, transcript, speakers, timestamps |
| Grain | Markdown zip, or a VTT, SRT or DOCX transcript | Notes, transcript, speakers, timestamps |
| Sembly | Notes and transcript downloaded as Markdown | Notes, transcript, speakers |
| Tactiq | TXT downloads | Transcript, speakers, highlights |
| Krisp | The exported transcript (`.txt`), or paste | Transcript, speakers |
| Bluedot | The downloaded transcript (TXT), or paste | Transcript, speakers, timestamps |
| Avoma | The transcript downloaded as VTT, or paste | Transcript, speakers, timestamps |
| Fellow | Notes exported to Word, or paste | Notes, agendas, action items |
| Supernormal | Paste | Notes, transcript, speakers |
| Notta | Exported TXT, DOCX or SRT files | Transcript, speakers, timestamps |
| Plaud | The transcript exported as TXT or SRT, and the summary as MD | Summary, transcript, speakers, timestamps |
| MacWhisper | Exported SRT, VTT or Markdown files | Transcript, speakers, timestamps |
| Superwhisper | A meeting's Markdown file, or paste | Summary, your notes, transcript |
| Shadow | Shadow's folder of Markdown files | Notes, transcript, speakers |
| Notion AI Meeting Notes | The page export zip, or paste | Summary, notes, transcript |
| Voice Memos | Paste the memo's transcript | Transcript. The memo's audio stays in Voice Memos. |

Some accounts limit how fast Cilica can read them. When that happens, Cilica waits and carries on by itself. MeetGeek's Free and Pro plans allow few requests a day, so a large account can take several days: run the import again each day and it picks up where it stopped.

## Meeting apps

There are 6 meeting apps. These imports bring the transcripts and summaries that the meeting app itself wrote.

| App | How to import | What comes across | Not imported |
| --- | --- | --- | --- |
| Zoom | The audio transcript (`.vtt`) from Recordings, and AI Companion summaries exported as Word | Summary, transcript, speakers, timestamps | My Notes. Zoom has no export for them, so copy and paste them. |
| Google Meet | The notes or transcript Doc from Drive, downloaded as Markdown | Summary, transcript, speakers | |
| Microsoft Teams | The transcript downloaded as `.vtt` from the meeting's Recap tab, or paste | Transcript, speakers, timestamps | Loop notes. Copy and paste them. |
| Webex | The downloaded meeting content | Summary, transcript, speakers, timestamps | |
| Slack huddles | Paste from the huddle's canvas | Notes | |
| Microsoft Loop | Paste | Notes | Loop has no export, so copying is the only way out. |

## Other files

If your app is not listed, choose **Other files**. It takes files, a folder or a zip, or pasted text.

| Format | How Cilica reads it |
| --- | --- |
| Markdown (`.md`, `.markdown`) | As a note. Front matter gives the title, tags and dates, and other keys are kept as properties. A "Transcript" heading splits off a real transcript. |
| Plain text (`.txt`) | As a transcript when most lines name a speaker, for example `Sam: Hello`. Otherwise as a note. |
| Subtitles (`.vtt`, `.srt`) | As a transcript with times and, where present, speakers. |
| Word (`.docx`) | Headings, lists and tables. Inline formatting and images are dropped. |
| HTML (`.html`) | Converted to Markdown. |
| CSV (`.csv`) | One note per row. Columns are matched by name, such as title, date, summary, notes, transcript, attendees and tags. Other columns become properties. |
| JSON (`.json`) | Google Keep notes and transcript files. |
| Evernote (`.enex`) | As for Evernote above. |
| Zip (`.zip`) | Opened, with any of the formats above read from inside. |

Folders become categories, and images that notes link to come along inside the notes.

## How imported notes look

- An item with a transcript or a start time becomes a meeting. Anything else becomes an ordinary note.
- The summary comes first. Your own notes follow under "My notes", then action items as a task list, then attendees and tags.
- Dates come from the other app where it gives them, and otherwise from the file.
- A note with no title is called "{App} note".
- Transcripts without times are shown in order, with the times hidden.

## Known limits

- Audio and video are never imported.
- PDFs, spreadsheets, presentations and other files that are not notes are left out and listed under **Not imported**.
- Images over 2 MB are left out. A line in the note marks where each one was.
- Files over 64 MB are skipped.
- A note that is already in Cilica is not updated by a later import.
- Cilica does not spot the same meeting arriving from two different apps. Both are imported.
- Speakers in imported transcripts are not linked to your Saved people.
- A summary and a transcript exported as two separate files arrive as two notes.
- Undo is offered only in the message shown when the import finishes.
- Reading Apple Notes directly needs a Mac.

## Related

- [Export and back up](/docs/using/export-and-backup/)
- [Organise your notes](/docs/using/organise/)
- [Where your notes live](/docs/using/where-notes-live/)
- [Troubleshooting](/docs/using/troubleshooting/)

<!-- CHECK: App count. The catalogue in code has 46 apps plus "Other files" (13 notes apps, 27 meeting note takers, 6 meeting apps). The app's own copy says 45 in three places: the picker's search placeholder, the setup welcome screen and the README. This page uses 46 and does not quote those strings. -->
<!-- CHECK: Otter. The app's step text says Cilica pairs an exported summary with its transcript by name, but no pairing code exists (each file becomes its own note). The page documents the code. Plaud's summary and transcript files are likewise not merged. -->
<!-- CHECK: Zoom. The file picker offers .pdf, but PDFs are always left out as "Other files". PDF is not listed on this page. -->
<!-- CHECK: Obsidian and Reflect "Not imported" pills say links "become plain text". In code, [[links]] are kept as written and Cilica reads them as links. The page says they are kept. -->
<!-- CHECK: Granola CSV column matching is unverified against a real export file. -->
<!-- CHECK: API plan requirements (Granola, Otter, tl;dv, Jamie, Fireflies, Fathom, Circleback) are quoted from the app's own plan notes and belong to third parties. Confirm they are current before publishing, or drop them. -->
<!-- CHECK: The Limitless route carries a plan note about the service winding down. Left out as a third-party claim; confirm whether to mention it. -->
<!-- CHECK: MeetGeek's "100 API calls a day, about 33 meetings" figure is summarised as "few requests a day". -->
<!-- CHECK: Whether version history shows any import label for imported notes is unverified. Not mentioned. -->
<!-- CHECK: The "Other files" fallback category is named from the Rust provider name ("From Files and folders"). Not stated on the page; confirm the name shown to people. -->
<!-- CHECK: The undo message lasts about 5 seconds. The page says "a few seconds". The README says "any import can be undone", which holds only within the same app session. -->
<!-- CHECK: The README says "Importing again only brings in what changed". In code, a changed item that is already imported is skipped. The page documents the code. -->
<!-- CHECK: The import button label is "Import {n notes}"; the steps shorten it to "Import". -->
<!-- CHECK: "Apple Notes: Markdown export" needs "macOS 26 or later" according to the app's step text. Left out of the table as an unconfirmed version requirement. -->
<!-- CHECK: Files over 64 MB are skipped silently (no entry under "Not imported"). Confirm whether the page should warn about that more strongly. -->
