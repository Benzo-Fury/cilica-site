/**
 * The search at the top of the docs home: every page and every heading on it, matched word by word
 * as you type. Arrow keys move through the results, Enter opens one, Escape clears, and "/" from
 * anywhere on the page jumps to the field.
 */

/** One thing the search can find: a page, or a heading on one. */
interface Entry { t: string; d: string; w: string; u: string }

const MAX = 8;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Scores an entry against the query words: title hits count most, and every word has to hit somewhere. */
function score(e: Entry, words: string[]): number {
  const title = e.t.toLowerCase();
  const rest = `${e.d} ${e.w}`.toLowerCase();
  let total = 0;
  for (const w of words) {
    if (title.startsWith(w)) total += 6;
    else if (title.includes(w)) total += 4;
    else if (rest.includes(w)) total += 1;
    else return 0;
  }
  // Pages before headings when they tie.
  return total + (e.d ? 0.5 : 0);
}

export function startDocsSearch(): void {
  const root = document.querySelector<HTMLElement>("[data-dh-search]");
  if (!root) return;
  const input = root.querySelector<HTMLInputElement>("[data-dh-q]")!;
  const list = root.querySelector<HTMLUListElement>("[data-dh-results]")!;
  const entries = JSON.parse(root.querySelector("[data-dh-index]")!.textContent ?? "[]") as Entry[];
  let hits: Entry[] = [];
  let active = 0;

  const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); };

  const paint = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) return close();
    const words = q.split(/\s+/);
    hits = entries.map((e) => [e, score(e, words)] as const).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, MAX).map(([e]) => e);
    active = 0;
    list.innerHTML = hits.length
      ? hits.map((e, i) => `<li role="option" id="dh-r${i}" aria-selected="${i === active}"><a href="${e.u}" tabindex="-1"><b>${esc(e.t)}</b><span>${esc(e.d ? e.w : `On “${e.w}”`)}</span></a></li>`).join("")
      : `<li class="dh-none">Nothing matches “${esc(input.value.trim())}”. Try another word, or browse the sections below.</li>`;
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    if (hits.length) input.setAttribute("aria-activedescendant", "dh-r0");
  };

  const move = (by: number) => {
    if (!hits.length) return;
    active = (active + by + hits.length) % hits.length;
    list.querySelectorAll("[role=option]").forEach((li, i) => li.setAttribute("aria-selected", String(i === active)));
    input.setAttribute("aria-activedescendant", `dh-r${active}`);
  };

  input.addEventListener("input", paint);
  input.addEventListener("focus", () => { if (input.value.trim()) paint(); });
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowDown") { ev.preventDefault(); move(1); }
    else if (ev.key === "ArrowUp") { ev.preventDefault(); move(-1); }
    else if (ev.key === "Enter" && hits[active] && !list.hidden) { ev.preventDefault(); location.href = hits[active].u; }
    else if (ev.key === "Escape") { input.value = ""; close(); }
  });
  document.addEventListener("click", (ev) => { if (!root.contains(ev.target as Node)) close(); });
  document.addEventListener("keydown", (ev) => {
    const t = ev.target as HTMLElement;
    if (ev.key !== "/" || ev.metaKey || ev.ctrlKey || ev.altKey || t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    ev.preventDefault();
    input.focus();
  });
}
