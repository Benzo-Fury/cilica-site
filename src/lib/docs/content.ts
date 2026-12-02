/**
 * The docs pages themselves: Markdown files under `src/docs/<part>/<slug>.md`, each with a title
 * and a one-sentence description in its front matter. Read once at build time.
 */
import { ORDER } from "./nav";

/** One page as written. */
export interface DocPage { id: string; title: string; description: string; body: string }

const files = import.meta.glob<string>("../../docs/**/*.md", { query: "?raw", import: "default", eager: true });

/** Reads `title` and `description` (JSON-quoted strings) from the front matter. */
function parse(id: string, text: string): DocPage {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`src/docs/${id}.md has no front matter. Start it with --- and a title and description.`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    const raw = line.slice(i + 1).trim();
    meta[line.slice(0, i).trim()] = raw.startsWith('"') ? (JSON.parse(raw) as string) : raw;
  }
  if (!meta.title || !meta.description) throw new Error(`src/docs/${id}.md needs both a title and a description in its front matter.`);
  return { id, title: meta.title, description: meta.description, body: text.slice(m[0].length).trim() };
}

/** Every page by id ("using/install"). */
export const PAGES: Record<string, DocPage> = Object.fromEntries(
  Object.entries(files).map(([path, text]) => {
    const id = path.replace(/^.*\/docs\//, "").replace(/\.md$/, "");
    return [id, parse(id, text)];
  }),
);

// A page left out of the sidebar, or a sidebar entry with no file, is a mistake worth stopping the build for.
for (const id of ORDER) if (!PAGES[id]) throw new Error(`The sidebar lists "${id}" but src/docs/${id}.md doesn't exist.`);
for (const id of Object.keys(PAGES)) if (!ORDER.includes(id)) throw new Error(`src/docs/${id}.md isn't in the sidebar. Add it to SECTIONS in src/lib/docs/nav.ts.`);

/** The page for an id; throws when there's none. */
export function page(id: string): DocPage {
  const p = PAGES[id];
  if (!p) throw new Error(`There's no docs page "${id}".`);
  return p;
}
