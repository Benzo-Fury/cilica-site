/**
 * Turns a docs page's Markdown into HTML at build time.
 *
 * Plain Markdown does most of the work: numbered lists become step rails (in CSS), `bash` blocks
 * become a terminal with a copy button, `> **Note:**` blockquotes become callouts, tables get a
 * frame, and a closing "Related" list becomes link cards. Block components are fenced with
 * `:::name` … `:::`; their syntax is described in `design/docs-draft/docs-components.md`.
 *
 * The few things that respond to a click (copy, the edit card, the swear jar, the theme swatches)
 * are wired up by `src/scripts/docs.ts`.
 */
import { marked } from "marked";
import { art, type ArtName } from "../pixelArt";
import { PAGES } from "./content";
import { place } from "./nav";

/** A heading listed under "On this page". */
export interface TocEntry { id: string; text: string }

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const md = (text: string) => marked.parse(text, { gfm: true, async: false }) as string;
const inline = (text: string) => marked.parseInline(text, { gfm: true, async: false }) as string;

/** One pixel illustration as inline SVG, or nothing for a name that doesn't exist. */
export function px(name: string, cls = ""): string {
  let a;
  try { a = art(name as ArtName); } catch { return ""; }
  return `<svg class="px ${cls}" viewBox="0 0 ${a.w} ${a.h}" width="${a.w * 3}" height="${a.h * 3}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${a.paths.map((p) => `<path class="px-${p.ink}" d="${p.d}"/>`).join("")}</svg>`;
}

/** The themes the app offers, for the gallery on the Appearance page. Painted by `scripts/docs.ts`. */
const THEMES = [
  ["plain", "Plain", "Still", "No scene"], ["ridgeline", "Ridgeline", "Still", "Still"], ["dusk", "Dusk", "Still", "Still"],
  ["pines", "Pines", "Still", "Still"], ["mesa", "Mesa", "Still", "Still"], ["ocean", "Ocean", "Still", "Still"], ["city", "City", "Still", "Still"],
  ["all_day", "All day", "Living", "Follows the clock"], ["four_seasons", "Four seasons", "Living", "Follows the month"],
  ["night_sky", "Night sky", "Living", "A star for every note"], ["open_water", "Open water", "Living", "Rare sightings"],
] as const;

// ---------- Block components ---------- //

type Block = (body: string, args: string) => string;

/** A card linking to another page, with that page's section illustration when none is given. */
function card(link: string, title: string, text: string, artName?: string): string {
  const id = link.match(/^\/docs\/(.+?)\/?$/)?.[1];
  const picture = artName ?? (id && PAGES[id] ? place(id).section.art : undefined);
  return `<a class="dc-card sq" href="${esc(link)}">${picture ? px(picture) : ""}<b>${esc(title)}</b><span>${text}</span></a>`;
}

const BLOCKS: Record<string, Block> = {
  cards(body) {
    const items = [...body.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)\s*(?:\{art=([a-z]+)\})?\s*:?\s*(.*)$/gm)];
    return `<div class="dc-cards">${items.map((m) => card(m[2], m[1], inline(m[4]), m[3])).join("")}</div>`;
  },
  columns(body, args) {
    const a = Object.fromEntries([...args.matchAll(/(left|right)=([a-z]+)/g)].map((m) => [m[1], m[2]]));
    const [left, right = ""] = body.split(/\n---\s*\n/);
    return `<div class="dc-cols"><div class="sq">${a.left ? px(a.left) : ""}${md(left)}</div><div class="sq">${a.right ? px(a.right) : ""}${md(right)}</div></div>`;
  },
  flow(body) {
    const parts = body.split("\n").filter((l) => l.trim()).map((l) => {
      if (l.startsWith(">")) {
        const [label, flag] = l.slice(1).split("|").map((s) => s.trim());
        return `<div class="dc-wire">${flag === "sealed" ? '<span class="dc-lock" aria-hidden="true"></span>' : ""}<i aria-hidden="true"></i><span>${esc(label)}</span></div>`;
      }
      const [name, title, sub = ""] = l.split("|").map((s) => s.trim());
      return `<div class="dc-node sq">${px(name)}<b>${esc(title)}</b><span>${esc(sub)}</span></div>`;
    });
    return `<div class="dc-flow">${parts.join("")}</div>`;
  },
  guards(body) {
    const mock: Record<string, string> = {
      free: `<div class="dc-mock dc-m-free"><i></i><span>Reading</span></div>`,
      undo: `<div class="dc-mock dc-m-toast"><span>Added to Roadmap review</span><span class="dc-m-btn">Undo</span></div>`,
      review: `<div class="dc-mock dc-m-card"><span>Ask Sam about pricing <span class="dc-del">soon</span> <span class="dc-ins">by Friday</span></span><div><span class="dc-m-btn">Reject</span><span class="dc-m-btn pri">Accept</span></div></div>`,
      confirm: `<div class="dc-mock dc-m-card"><span>Delete “Old roadmap”?</span><div><span class="dc-m-btn">Cancel</span><span class="dc-m-btn dng">Delete</span></div></div>`,
    };
    const tag: Record<string, string> = { free: "Runs freely", undo: "With Undo", review: "You review", confirm: "Always asks" };
    const rows = body.split("\n").filter((l) => l.includes("|")).map((l) => {
      const [kind, title, text = ""] = l.split("|").map((s) => s.trim());
      return `<div class="dc-guard sq"><div><small>${tag[kind] ?? ""}</small><b>${esc(title)}</b><p>${inline(text)}</p></div><div aria-hidden="true">${mock[kind] ?? ""}</div></div>`;
    });
    return `<div class="dc-guards">${rows.join("")}</div>`;
  },
  diff(body) {
    let title = "Note";
    const rows = body.split("\n").filter((l) => {
      const m = l.match(/^title:\s*(.*)$/);
      if (m) title = m[1];
      return !m && l.trim();
    }).map((l) => l.startsWith("- ") ? `<span><span class="dc-del">${esc(l.slice(2))}</span></span>` : l.startsWith("+ ") ? `<span><span class="dc-ins">${esc(l.slice(2))}</span></span>` : `<span>${esc(l.trim())}</span>`);
    return `<div class="dc-diff sq" data-diff><div class="dc-diff-hd"><i aria-hidden="true"></i>Cilica suggests an edit to <b>${esc(title)}</b></div><div class="dc-diff-bd">${rows.join("")}</div><div class="dc-diff-ft"><span class="dc-diff-st" aria-live="polite"></span><button class="btn btn-secondary btn-sm" type="button" data-diff-do="Rejected">Reject</button><button class="btn btn-primary btn-sm" type="button" data-diff-do="Accepted">Accept</button><button class="btn btn-secondary btn-sm" type="button" data-diff-undo hidden>Undo</button></div></div>`;
  },
  transcript(body) {
    const who: string[] = [];
    const rows = body.split("\n").filter((l) => l.includes(":")).map((l) => {
      const i = l.indexOf(":"), name = l.slice(0, i).trim(), said = l.slice(i + 1).trim();
      if (!who.includes(name)) who.push(name);
      const initials = /^Person \d+$/.test(name) ? name.replace("Person ", "P") : name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      return `<div class="sp${(who.indexOf(name) % 8) + 1}"><span class="av">${esc(initials)}</span><span><b>${esc(name)}</b><p>${inline(said)}</p></span></div>`;
    });
    return `<div class="dc-tx sq">${rows.join("")}</div>`;
  },
  qa(body) {
    const items = body.split(/^### /m).slice(1).map((part) => {
      const i = part.indexOf("\n");
      const question = i < 0 ? part : part.slice(0, i), answer = i < 0 ? "" : part.slice(i + 1);
      return `<details class="sq"><summary>${inline(question.trim())}</summary><div class="dc-ans">${finish(md(answer))}</div></details>`;
    });
    return `<div class="dc-qa">${items.join("")}</div>`;
  },
  art(body, args) {
    return `<figure class="dc-art sq">${px(args.trim())}${body.trim() ? `<figcaption>${inline(body.trim())}</figcaption>` : ""}</figure>`;
  },
  themes() {
    const shelf = (name: string) => `<p class="dc-shelf">${name}</p><div class="dc-themes">${THEMES.filter((t) => t[2] === name).map((t) => `<figure class="dc-theme sq" data-theme-swatch="${t[0]}"><canvas aria-hidden="true"></canvas><figcaption><b>${t[1]}</b><span>${t[3]}</span></figcaption></figure>`).join("")}</div>`;
    return `<div>${shelf("Still")}${shelf("Living")}</div>`;
  },
  swearjar() {
    return `<div class="dc-jar sq" data-jar><div class="dc-jar-glass" aria-hidden="true"></div><div><b data-jar-count>0</b><span>in the jar</span><button class="btn btn-primary btn-sm" type="button" data-jar-add>Say a bad word</button></div></div>`;
  },
};

// ---------- Plain Markdown, dressed ---------- //

const slug = (text: string) => text.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Frames tables, turns labelled blockquotes into callouts and code blocks into terminals. */
function finish(html: string): string {
  return html
    .replace(/<table>/g, '<div class="dc-tbl sq"><table>').replace(/<\/table>/g, "</table></div>")
    .replace(/<blockquote>([\s\S]*?)<\/blockquote>/g, (_, inner: string) => {
      const kind = inner.match(/<strong>(Note|Tip|Warning):<\/strong>/)?.[1] ?? "Note";
      const look = { Note: ["note", "note"], Tip: ["tip", "check"], Warning: ["warn", "lock"] }[kind]!;
      return `<div class="dc-call dc-call-${look[0]} sq">${px(look[1])}<div>${inner}</div></div>`;
    })
    .replace(/<pre><code(?: class="language-([\w-]+)")?>([\s\S]*?)<\/code><\/pre>/g, (_, lang: string | undefined, code: string) => {
      const term = lang === "bash" || lang === "sh";
      const text = code.replace(/\n$/, "");
      // A prompt before each command; comments and continuation lines go without one.
      const shown = term ? text.split("\n").map((l) => (l.trim() && !l.startsWith("#") && !/^\s/.test(l) ? '<span class="dc-ps">$ </span>' : "") + l).join("\n") : text;
      return `<div class="dc-code${term ? " dc-term" : ""} sq"><div class="dc-code-bar">${term ? '<span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>' : ""}<span>${term ? "Terminal" : esc(lang ?? "text")}</span><button class="dc-copy" type="button" data-copy>Copy</button></div><pre class="mono"><code>${shown}</code></pre></div>`;
    });
}

/** A page's HTML and the headings for "On this page". */
export function render(body: string): { html: string; toc: TocEntry[] } {
  const blocks: [string, string, string][] = [];
  // A closing "Related" list of links becomes cards with each page's own description.
  let src = body.replace(/^## Related\n+((?:- .*\n?)+)\s*$/m, (_, list: string) => {
    const links = [...list.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
    const cards = links.map((m) => card(m[2], m[1], esc(PAGES[m[2].match(/^\/docs\/(.+?)\/?$/)?.[1] ?? ""]?.description ?? ""))).join("");
    blocks.push(["raw", "", `<div class="dc-cards">${cards}</div>`]);
    return `## Related\n\n<div data-block="${blocks.length - 1}"></div>\n`;
  });
  src = src.replace(/^:::([a-z]+)[ \t]*(.*)\n([\s\S]*?)^:::[ \t]*$/gm, (_, name: string, args: string, inner: string) => {
    blocks.push([name, args, inner]);
    return `\n\n<div data-block="${blocks.length - 1}"></div>\n\n`;
  });

  const toc: TocEntry[] = [];
  const seen = new Set<string>();
  let html = finish(md(src)).replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    let id = slug(inner) || "section";
    while (seen.has(id)) id += "-2";
    seen.add(id);
    toc.push({ id, text: inner.replace(/<[^>]+>/g, "") });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  html = html.replace(/<div data-block="(\d+)"><\/div>/g, (_, i: string) => {
    const [name, args, inner] = blocks[+i];
    if (name === "raw") return inner;
    const block = BLOCKS[name];
    if (!block) throw new Error(`A docs page uses the block ":::${name}", which doesn't exist. See design/docs-draft/docs-components.md.`);
    return block(inner, args);
  });
  return { html, toc };
}
