/**
 * What the docs pages do after loading: the sidebar's filter and its menu on small screens, the
 * "On this page" marker, copy buttons, the edit card and swear jar blocks, and the theme swatches
 * on the Appearance page. Every page reads in full without this.
 */

type Rgb = [number, number, number];

// ---------- Sidebar ---------- //

/** Narrows the sidebar to pages whose title or summary contains what's typed. */
function startFind(): void {
  const input = document.querySelector<HTMLInputElement>("[data-docs-find]");
  if (!input) return;
  const sections = [...document.querySelectorAll<HTMLDetailsElement>("[data-docs-sec]")];
  const wasOpen = sections.map((s) => s.open);
  const none = document.querySelector<HTMLElement>("[data-docs-none]");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let any = false;
    sections.forEach((sec, i) => {
      let inSection = false;
      sec.querySelectorAll<HTMLElement>("[data-docs-group]").forEach((group) => {
        let inGroup = false;
        group.querySelectorAll<HTMLElement>("[data-find]").forEach((a) => {
          const hit = !q || a.dataset.find!.includes(q);
          a.hidden = !hit;
          inGroup ||= hit;
        });
        group.hidden = !inGroup;
        inSection ||= inGroup;
      });
      sec.hidden = !inSection;
      sec.open = q ? inSection : wasOpen[i];
      any ||= inSection;
    });
    if (none) none.hidden = any;
  });
}

/** On small screens the sidebar folds behind one button. */
function startMenu(): void {
  const side = document.querySelector<HTMLElement>("[data-docs-side]");
  const button = document.querySelector<HTMLButtonElement>("[data-docs-menu]");
  if (!side || !button) return;
  button.addEventListener("click", () => {
    const open = side.toggleAttribute("data-open");
    button.setAttribute("aria-expanded", String(open));
  });
}

/** Marks the heading being read in "On this page". */
function startRail(): void {
  const rail = document.querySelector<HTMLElement>("[data-docs-rail]");
  if (!rail || !("IntersectionObserver" in window)) return;
  const links = [...rail.querySelectorAll<HTMLAnchorElement>("a")];
  const heads = links.map((a) => document.getElementById(a.hash.slice(1))).filter((h): h is HTMLElement => !!h);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.hash === `#${e.target.id}`));
  }, { rootMargin: "-88px 0px -70% 0px" });
  heads.forEach((h) => io.observe(h));
}

// ---------- Blocks ---------- //

/** Copy buttons on code blocks. Prompts aren't copied. */
function startCopy(): void {
  document.addEventListener("click", (e) => {
    const button = (e.target as Element).closest<HTMLButtonElement>("[data-copy]");
    if (!button) return;
    const pre = button.closest(".dc-code")!.querySelector("pre")!;
    const clone = pre.cloneNode(true) as HTMLElement;
    clone.querySelectorAll(".dc-ps").forEach((p) => p.remove());
    const done = () => { button.textContent = "Copied"; setTimeout(() => { button.textContent = "Copy"; }, 1400); };
    const select = () => { const r = document.createRange(); r.selectNodeContents(pre); getSelection()?.removeAllRanges(); getSelection()?.addRange(r); };
    try { navigator.clipboard.writeText(clone.textContent ?? "").then(done, select); } catch { select(); }
  });
}

/** The edit card: Accept or Reject settles it, Undo puts it back. */
function startDiffs(): void {
  document.querySelectorAll<HTMLElement>("[data-diff]").forEach((card) => {
    const status = card.querySelector<HTMLElement>(".dc-diff-st")!;
    const choices = [...card.querySelectorAll<HTMLButtonElement>("[data-diff-do]")];
    const undo = card.querySelector<HTMLButtonElement>("[data-diff-undo]")!;
    const set = (state: string | null) => {
      if (state) card.dataset.state = state; else delete card.dataset.state;
      status.textContent = state ?? "";
      choices.forEach((b) => { b.hidden = !!state; });
      undo.hidden = !state;
    };
    choices.forEach((b) => b.addEventListener("click", () => set(b.dataset.diffDo!)));
    undo.addEventListener("click", () => set(null));
  });
}

/** The swear jar: each press drops a coin. */
function startJars(): void {
  document.querySelectorAll<HTMLElement>("[data-jar]").forEach((jar) => {
    const glass = jar.querySelector<HTMLElement>(".dc-jar-glass")!;
    const count = jar.querySelector<HTMLElement>("[data-jar-count]")!;
    let n = 0;
    jar.querySelector("[data-jar-add]")!.addEventListener("click", () => {
      count.textContent = String(++n);
      if (n > 36) return;
      const coin = document.createElement("i");
      coin.className = "dc-coin";
      coin.style.left = `${6 + ((n * 37) % 52)}px`;
      coin.style.bottom = `${3 + Math.floor((n - 1) / 3) * 7}px`;
      glass.appendChild(coin);
    });
  });
}

// ---------- Theme swatches ---------- //

/** A theme's look, as the app's tokens have it: canvas, ink and the scene's tint. */
type Look = [canvas: string, ink: string, tint: string];
const PLAIN: Record<"light" | "dark", Look> = { light: ["#fdfbfa", "#1c1a18", "#fa9524"], dark: ["#1b1917", "#ebe9e7", "#f79c36"] };
const PINES: Record<"light" | "dark", Look> = { light: ["#f4f7f1", "#1b241c", "#5f9a6b"], dark: ["#111a14", "#e6eee6", "#4f9a62"] };
/** Each theme's scene and its light and dark looks (`color.looks` in the app's tokens.json). */
const SWATCHES: Record<string, { scene: string | null; stars?: boolean } & Record<"light" | "dark", Look>> = {
  plain: { scene: null, ...PLAIN },
  ridgeline: { scene: "ridgeline", ...PLAIN },
  dusk: { scene: "ridgeline", light: ["#f8f6fb", "#1f1830", "#a06ae0"], dark: ["#17131f", "#ece8f4", "#b06cf0"] },
  pines: { scene: "pines", ...PINES },
  mesa: { scene: "mesa", light: ["#fbf6ef", "#2a1c14", "#e2703a"], dark: ["#1c1410", "#f3e9e0", "#d2622e"] },
  ocean: { scene: "ocean", light: ["#e4eef0", "#0c1f2f", "#1a9e9e"], dark: ["#0e1820", "#e3edf2", "#3c8fc4"] },
  city: { scene: "city", light: ["#f5f6f9", "#171a26", "#6f7cc4"], dark: ["#10111a", "#e9e9f1", "#5560b4"] },
  all_day: { scene: "ridgeline", ...PLAIN },
  four_seasons: { scene: "pines", ...PINES },
  night_sky: { scene: "ridgeline", stars: true, light: PLAIN.dark, dark: PLAIN.dark },
  open_water: { scene: "ocean", light: ["#eef3f7", "#0e1c2c", "#1f5a9c"], dark: ["#0b131c", "#e2ecf3", "#2a6fc0"] },
};

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const hex = (h: string): Rgb => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
function rng(seed: number): () => number { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

/** Paints a theme's pixel scene: a dithered sky, a sun, and the theme's own land. */
function paintScene(cv: HTMLCanvasElement, scene: string | null, look: Look, stars = false, seed = 5): void {
  const W = Math.max(40, Math.round(cv.clientWidth / 3)), H = Math.max(16, Math.round(cv.clientHeight / 3));
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  const img = ctx.createImageData(W, H);
  const canvas = hex(look[0]), ink = hex(look[1]), warm = hex(look[2]);
  const dark = (canvas[0] + canvas[1] + canvas[2]) / 3 < 128;
  const put = (x: number, y: number, c: Rgb) => { if (x < 0 || y < 0 || x >= W || y >= H) return; img.data.set([c[0], c[1], c[2], 255], (y * W + x) * 4); };
  const sky = [0, 0.06, 0.13, 0.21, 0.3].map((v) => mix(canvas, warm, dark ? v * 0.55 : v));
  const r = rng(seed * 977 + (scene ? scene.length : 0));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const f = (y / H) * (sky.length - 1), i = Math.min(sky.length - 2, Math.floor(f));
    put(x, y, f - i > BAYER[(y & 3) * 4 + (x & 3)] ? sky[i + 1] : sky[i]);
  }
  if (stars || dark) for (let k = 0; k < (stars ? 46 : 14); k++) put(Math.floor(r() * W), Math.floor(r() * H * 0.6), mix(canvas, ink, 0.5 + r() * 0.4));
  const sx = W * (0.62 + r() * 0.2), sy = H * (scene === "ocean" ? 0.56 : 0.44), sr = Math.max(5, H * 0.24);
  const sun = dark ? mix(ink, warm, 0.25) : mix(canvas, warm, 0.5), core = dark ? mix(ink, warm, 0.08) : mix(canvas, warm, 0.24);
  for (let y = Math.floor(sy - sr - 1); y <= sy + sr + 1; y++) for (let x = Math.floor(sx - sr - 1); x <= sx + sr + 1; x++) {
    const d = Math.hypot(x + 0.5 - sx, y + 0.5 - sy);
    if (d <= sr * 0.62) put(x, y, core); else if (d <= sr - 1.5 || (d <= sr + 0.5 && ((x + y) & 1) === 0)) put(x, y, sun);
  }
  const land = (i: number, n: number) => { const depth = i / Math.max(1, n - 1); return mix(mix(canvas, warm, dark ? 0.1 : 0.18), ink, dark ? 0.24 - depth * 0.12 : 0.1 + depth * 0.3); };
  const fill = (top: (x: number) => number, c: Rgb) => { for (let x = 0; x < W; x++) { const v = top(x), y0 = Math.floor(v); if (((x + y0) & 1) === 0 || v - y0 < 0.5) put(x, y0, c); for (let y = y0 + 1; y < H; y++) put(x, y, c); } };
  const wave = (base: number, amp: number, freq: number, ph: number) => (x: number) => base + Math.sin((x / W) * Math.PI * freq + ph) * amp + Math.sin((x / W) * Math.PI * freq * 2.7 + ph * 1.3) * amp * 0.3;
  if (scene === "ridgeline" || scene === "pines") {
    for (let i = 0; i < 4; i++) {
      const top = wave(H * (0.52 + i * 0.13), H * (0.1 - i * 0.015), 1.6 + i * 0.5, seed + i * 2.1), c = land(i, 4);
      if (scene === "pines" && i >= 1) for (let x = 2 + Math.floor(r() * 4); x < W; x += 3 + Math.floor(r() * (7 - i))) {
        const h = 3 + Math.floor(r() * (2 + i * 2)), b = Math.floor(top(x));
        for (let j = 0; j < h; j++) { const half = Math.floor(((j * (1.2 + i * 0.25)) / h) * 2); for (let dx = -half; dx <= half; dx++) put(x + dx, b - h + j, c); }
      }
      fill(top, c);
    }
  } else if (scene === "mesa") {
    for (let i = 0; i < 4; i++) {
      const base = H * (0.5 + i * 0.14), step = 10 + Math.floor(r() * 10);
      const hs = Array.from({ length: Math.ceil(W / step) + 2 }, () => Math.floor(r() * (H * (0.22 - i * 0.04))));
      fill((x) => { const k = Math.floor(x / step); return base - (x % step < 2 ? (hs[k] + hs[k + 1]) / 2 : hs[k]) + 0.4; }, land(i, 4));
    }
  } else if (scene === "ocean") {
    const hz = Math.floor(H * 0.58), sea = mix(mix(canvas, warm, dark ? 0.22 : 0.34), ink, dark ? 0.05 : 0.12), glint = mix(sea, canvas, dark ? 0.16 : 0.5);
    for (let y = hz; y < H; y++) for (let x = 0; x < W; x++) {
      const deep = mix(sea, ink, ((y - hz) / (H - hz)) * (dark ? 0.1 : 0.24));
      const crest = Math.sin(x * 0.42 + y * 1.9 + seed) > 0.72 - (y - hz) * 0.01 && ((x + y) & 1) === 0;
      const path = Math.abs(x + 0.5 - sx) < sr * 0.55 && ((y - hz) & 1) === 0 && ((x + y) & 3) !== 0;
      put(x, y, path || crest ? glint : deep);
    }
  } else if (scene === "city") {
    for (let i = 0; i < 3; i++) {
      const c = land(i + 1, 4), lit = mix(c, warm, dark ? 0.9 : 0.55);
      for (let x = Math.floor(r() * 3) - 2; x < W;) {
        const w = 4 + Math.floor(r() * 7), h = Math.floor(H * (0.2 + (3 - i) * 0.1) + r() * H * 0.28);
        for (let dx = 0; dx < w; dx++) for (let y = H - h; y < H; y++) put(x + dx, y, c);
        if (i > 0) for (let wy = H - h + 2; wy < H - 1; wy += 3) for (let wx = x + 1; wx < x + w - 1; wx += 2) if (r() > (dark ? 0.45 : 0.78)) put(wx, wy, lit);
        x += w + (r() > 0.6 ? 1 : 0);
      }
    }
  }
  ctx.putImageData(img, 0, 0);
}

/** Paints each theme card in that theme's colours, in the page's light or dark. */
function startSwatches(): void {
  const cards = [...document.querySelectorAll<HTMLElement>("[data-theme-swatch]")];
  if (!cards.length) return;
  const paint = () => {
    const scheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    for (const card of cards) {
      const t = SWATCHES[card.dataset.themeSwatch!];
      if (!t) continue;
      const look = t[scheme];
      card.style.setProperty("--t-canvas", look[0]);
      card.style.setProperty("--t-ink", look[1]);
      paintScene(card.querySelector("canvas")!, t.scene, look, t.stars);
    }
  };
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  let timer = 0;
  addEventListener("resize", () => { clearTimeout(timer); timer = window.setTimeout(paint, 150); });
}

export function startDocs(): void {
  startFind();
  startMenu();
  startRail();
  startCopy();
  startDiffs();
  startJars();
  startSwatches();
}
