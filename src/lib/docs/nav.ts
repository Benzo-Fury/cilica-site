/**
 * The docs' structure: sections, the groups inside them, and the pages in reading order. A page's
 * id is its folder and file name under `src/docs` ("using/install"), and its address is
 * `/docs/<id>/`. Self-hosting is one section among the others, with its own groups.
 */
import type { ArtName } from "../pixelArt";

/** A named run of pages inside a section; `label` is null when the pages need no heading. */
export interface DocGroup { label: string | null; pages: string[] }
/** A sidebar section, the illustration it wears and one line on what it covers (for the docs home). */
export interface DocSection { name: string; art: ArtName; blurb: string; groups: DocGroup[] }

const using = (...slugs: string[]) => slugs.map((s) => `using/${s}`);
const hosting = (...slugs: string[]) => slugs.map((s) => `self-hosting/${s}`);

export const SECTIONS: DocSection[] = [
  { name: "Get started", art: "laptop", blurb: "Install the app and learn the few ideas everything else builds on.", groups: [{ label: null, pages: using("install", "first-note", "concepts", "where-notes-live") }] },
  {
    name: "Notes", art: "note", blurb: "Write in Markdown, link and tag notes, and find them again.", groups: [
      { label: "Write", pages: using("markdown", "links-tags-properties") },
      { label: "Find your way", pages: using("organise", "search", "graph") },
      { label: "In and out", pages: using("import", "export-and-backup") },
    ],
  },
  {
    name: "Cilica, the assistant", art: "gateway", blurb: "Ask Cilica to find, sort or rewrite notes, and check every change.", groups: [
      { label: null, pages: using("ask-cilica", "review-and-undo") },
      { label: "Set up and automate", pages: using("models-and-keys", "scheduled-tasks") },
    ],
  },
  {
    name: "Meetings", art: "mic", blurb: "Record calls without a bot, then get a transcript and a summary.", groups: [
      { label: "Record", pages: using("record-a-meeting", "how-recording-works") },
      { label: "After the call", pages: using("transcription", "speakers-and-people", "summaries") },
    ],
  },
  {
    name: "Make it yours", art: "palette", blurb: "Themes, Home, shortcuts, and the details there for the fun of it.", groups: [
      { label: null, pages: using("appearance", "home", "small-touches") },
      { label: "Reference", pages: using("keyboard-shortcuts", "settings") },
    ],
  },
  {
    name: "Sync and sharing", art: "sync", blurb: "Sign in to a server, keep devices in step and share a note.", groups: [
      { label: "Your account", pages: using("accounts-and-servers", "encryption-and-unlocking") },
      { label: "With other people", pages: using("share-a-note", "web-editor") },
    ],
  },
  { name: "Privacy and help", art: "lock", blurb: "What stays on your computer, and what to do when something goes wrong.", groups: [{ label: null, pages: using("privacy", "troubleshooting", "faq", "get-help") }] },
  {
    name: "Self-hosting", art: "server", blurb: "Run the server yourself: install, configure and keep it running.", groups: [
      { label: "Start here", pages: hosting("overview", "requirements", "licence") },
      { label: "Install", pages: hosting("quick-start", "single-binary", "reverse-proxy", "first-run", "optional-parts") },
      { label: "Configure", pages: hosting("email", "sign-up-and-plans", "providers", "configuration", "settings") },
      { label: "Operate", pages: hosting("admin-dashboard", "management-api", "logs-and-health", "upgrade", "backup-and-restore", "master-key", "scaling") },
      { label: "Reference", pages: hosting("security-model", "troubleshooting") },
    ],
  },
];

/** Every page id in reading order. */
export const ORDER: string[] = SECTIONS.flatMap((s) => s.groups.flatMap((g) => g.pages));

/** Where a page sits: its section, its group, and the pages either side of it. */
export function place(id: string): { section: DocSection; group: DocGroup; prev?: string; next?: string } {
  for (const section of SECTIONS)
    for (const group of section.groups)
      if (group.pages.includes(id)) {
        const i = ORDER.indexOf(id);
        return { section, group, prev: ORDER[i - 1], next: ORDER[i + 1] };
      }
  throw new Error(`The docs page "${id}" isn't in the sidebar. Add it to SECTIONS in src/lib/docs/nav.ts.`);
}

/** A page's address on the site. */
export const href = (id: string) => `/docs/${id}/`;
