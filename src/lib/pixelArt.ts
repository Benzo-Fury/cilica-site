/**
 * Pixel illustrations in the style of the Cilica server's account pages (`src/web/client/art.tsx`
 * in the server repository): an object in front of a dithered sun, in six inks mixed from the theme
 * tokens. Here they are drawn at build time into inline SVG, one path per ink, so they ship no
 * script, stay sharp at any size and follow the theme through the `--px-*` properties in
 * `selfhost.css`.
 *
 * The small drawings shared with the server (lock, key, laptop, note, person, phone, mail) are
 * copied from it by hand; a change to one of those is made in both places.
 */

/** Which colour an art pixel takes: outline, fill, shade, grey, warm or strong warm. */
export type Ink = "o" | "f" | "s" | "g" | "w" | "W";

/** A drawing ready to print: its size in art pixels and one SVG path per ink. */
export interface PixelArt {
  w: number;
  h: number;
  paths: { ink: Ink; d: string }[];
}

/** A grid of art pixels and the few shapes the illustrations are made of. */
export class Sketch {
  readonly cells: (Ink | null)[];

  constructor(readonly w = 24, readonly h = 20) {
    this.cells = new Array(w * h).fill(null);
  }

  /** Colours one pixel, ignoring anything off the grid. */
  set(x: number, y: number, c: Ink | null): void {
    const i = Math.round(x);
    const j = Math.round(y);
    if (i >= 0 && j >= 0 && i < this.w && j < this.h) this.cells[j * this.w + i] = c;
  }

  /** The ink at a pixel, or `null` when it's empty or off the grid. */
  get(x: number, y: number): Ink | null {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.cells[y * this.w + x] : null;
  }

  /** A filled rectangle. */
  rect(x: number, y: number, w: number, h: number, c: Ink | null): void {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.set(i, j, c);
  }

  /** A filled rectangle with a one-pixel outline. */
  box(x: number, y: number, w: number, h: number, c: Ink): void {
    this.rect(x, y, w, h, c);
    this.rect(x, y, w, 1, "o");
    this.rect(x, y + h - 1, w, 1, "o");
    this.rect(x, y, 1, h, "o");
    this.rect(x + w - 1, y, 1, h, "o");
  }

  /** A one-pixel line (Bresenham). */
  line(x0: number, y0: number, x1: number, y1: number, c: Ink): void {
    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let e = dx + dy;
    for (;;) {
      this.set(x0, y0, c);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * e;
      if (e2 >= dy) { e += dy; x0 += sx; }
      if (e2 <= dx) { e += dx; y0 += sy; }
    }
  }

  /** Calls `paint` for every pixel with its distance from (cx, cy). */
  around(cx: number, cy: number, paint: (x: number, y: number, d: number) => void): void {
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) paint(x, y, Math.hypot(x + 0.5 - cx, y + 0.5 - cy));
  }

  /** A filled circle. */
  disc(cx: number, cy: number, r: number, c: Ink | null): void {
    this.around(cx, cy, (x, y, d) => { if (d <= r) this.set(x, y, c); });
  }

  /** A one-pixel circle. */
  ring(cx: number, cy: number, r: number, c: Ink): void {
    this.around(cx, cy, (x, y, d) => { if (d <= r && d > r - 1.1) this.set(x, y, c); });
  }

  /** The warm sun behind each object, dithered at its edge. */
  sun(cx: number, cy: number, r: number): void {
    this.around(cx, cy, (x, y, d) => {
      if (d <= r - 1.5 || (d <= r + 0.5 && ((x + y) & 1) === 0)) this.set(x, y, "w");
    });
  }

  /** A checkerboard of one colour over what's there. */
  dither(x: number, y: number, w: number, h: number, c: Ink): void {
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) if (((i + j) & 1) === 0) this.set(i, j, c);
  }

  /** The laptop several illustrations share, with an empty screen. */
  laptop(): void {
    this.sun(19.5, 5.5, 5);
    this.box(4, 3, 16, 11, "f");
    this.box(1, 14, 22, 3, "s");
    this.rect(9, 15, 6, 1, "g");
  }

  /** One rack unit: a case with two lights, vent slots and drive bays. */
  unit(x: number, y: number, w: number, h: number, lit: Ink = "W"): void {
    this.box(x, y, w, h, "f");
    const mid = y + Math.floor(h / 2);
    this.rect(x + 2, mid - 1, 2, 2, lit);
    this.rect(x + 5, mid - 1, 2, 2, "g");
    for (let i = x + 9; i < x + w - 9; i += 2) this.rect(i, y + 2, 1, h - 4, "s");
    this.box(x + w - 8, y + 2, 3, h - 4, "s");
    this.box(x + w - 5, y + 2, 3, h - 4, "s");
  }

  /** The drawing as one path per ink, each run of pixels in a row merged into one rectangle. */
  print(): PixelArt {
    const by = new Map<Ink, string[]>();
    for (let y = 0; y < this.h; y++) {
      let x = 0;
      while (x < this.w) {
        const ink = this.cells[y * this.w + x];
        let end = x + 1;
        while (end < this.w && this.cells[y * this.w + end] === ink) end++;
        if (ink) {
          if (!by.has(ink)) by.set(ink, []);
          by.get(ink)!.push(`M${x} ${y}h${end - x}v1h${x - end}z`);
        }
        x = end;
      }
    }
    return { w: this.w, h: this.h, paths: [...by].map(([ink, d]) => ({ ink, d: d.join("") })) };
  }
}

// ---------- The small illustrations (24 × 20) ---------- //

/** How each small illustration is drawn. */
const ARTS = {
  // Shared with the server's account pages
  lock: (s: Sketch) => {
    s.sun(18, 4.5, 5);
    s.ring(12, 9, 5.5, "o");
    s.ring(12, 9, 4.5, "o");
    s.box(5, 9, 15, 10, "W");
    s.dither(6, 10, 13, 3, "w");
    s.disc(12.5, 13, 1.5, "o");
    s.rect(12, 14, 1, 3, "o");
  },
  key: (s: Sketch) => {
    s.sun(18, 5.5, 5);
    s.box(10, 9, 12, 3, "f");
    s.box(15, 11, 2, 4, "f");
    s.box(19, 11, 2, 5, "f");
    s.disc(6.5, 10.5, 5, "o");
    s.disc(6.5, 10.5, 4, "W");
    s.dither(3, 7, 7, 3, "w");
    s.disc(6.5, 10.5, 1.4, "f");
  },
  laptop: (s: Sketch) => {
    s.laptop();
    s.rect(6, 7, 2, 3, "g");
    s.rect(9, 7, 2, 3, "g");
    s.rect(12, 8, 1, 1, "g");
    s.rect(13, 7, 2, 3, "g");
    s.rect(16, 7, 2, 3, "W");
  },
  note: (s: Sketch) => {
    s.sun(18.5, 4.5, 5);
    s.box(5, 2, 13, 17, "f");
    s.rect(14, 2, 4, 4, null);
    s.line(14, 2, 17, 5, "o");
    s.rect(14, 2, 1, 4, "o");
    s.rect(14, 5, 4, 1, "o");
    s.rect(7, 7, 7, 1, "g");
    s.rect(7, 10, 8, 1, "g");
    s.rect(7, 13, 5, 1, "g");
    s.rect(7, 15, 3, 1, "W");
  },
  person: (s: Sketch) => {
    s.sun(18, 5, 5);
    s.disc(9.5, 7.5, 3.8, "o");
    s.disc(9.5, 7.5, 2.8, "f");
    s.around(9.5, 19.5, (x, y, d) => { if (y >= 12 && d <= 7.5) s.set(x, y, d > 6.5 ? "o" : "f"); });
    s.rect(2, 19, 16, 1, "o");
    s.rect(19, 11, 2, 7, "W");
    s.rect(16.5, 13.5, 7, 2, "W");
  },

  // Drawn for the site
  /** Two rack units: the server itself. */
  server: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.box(2, 4, 20, 7, "f");
    s.box(2, 10, 20, 7, "f");
    for (const y of [6, 12]) {
      s.rect(4, y, 2, 2, "W");
      s.rect(7, y, 2, 2, "g");
      s.rect(12, y, 1, 3, "s");
      s.rect(14, y, 1, 3, "s");
      s.rect(16, y, 1, 3, "s");
      s.rect(18, y, 2, 3, "s");
    }
    s.rect(4, 17, 2, 2, "o");
    s.rect(18, 17, 2, 2, "o");
  },
  /** Two notes with arrows passing between them: sync. */
  sync: (s: Sketch) => {
    s.sun(12, 10, 6);
    s.box(1, 4, 8, 11, "f");
    s.rect(3, 7, 4, 1, "g");
    s.rect(3, 9, 4, 1, "g");
    s.rect(3, 11, 2, 1, "g");
    s.box(15, 4, 8, 11, "f");
    s.rect(17, 7, 4, 1, "g");
    s.rect(17, 9, 4, 1, "g");
    s.rect(17, 11, 2, 1, "W");
    s.rect(10, 7, 4, 1, "o");
    s.set(12, 6, "o"); s.set(13, 7, "o"); s.set(12, 8, "o");
    s.rect(10, 12, 4, 1, "o");
    s.set(11, 11, "o"); s.set(10, 12, "o"); s.set(11, 13, "o");
  },
  /** A note with a chain link on its corner: sharing by link. */
  link: (s: Sketch) => {
    s.sun(18, 5, 5);
    s.box(3, 2, 13, 16, "f");
    s.rect(5, 5, 8, 1, "g");
    s.rect(5, 8, 6, 1, "g");
    s.rect(5, 11, 4, 1, "g");
    s.box(8, 12, 8, 5, "W");
    s.rect(10, 14, 4, 1, "f");
    s.box(14, 12, 8, 5, "W");
    s.rect(16, 14, 4, 1, "f");
    s.rect(13, 14, 4, 1, "o");
  },
  /** A note with two cursors on it: editing together. */
  together: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.box(3, 2, 15, 16, "f");
    s.rect(5, 5, 9, 1, "g");
    s.rect(5, 8, 6, 1, "g");
    s.rect(12, 7, 1, 3, "W");
    s.rect(5, 11, 10, 1, "g");
    s.rect(5, 14, 4, 1, "g");
    s.rect(10, 13, 1, 3, "o");
    s.box(13, 11, 9, 5, "W");
    s.rect(15, 13, 5, 1, "o");
  },
  /** A browser window with a note inside: the web editor. */
  browser: (s: Sketch) => {
    s.sun(19, 4, 5);
    s.box(2, 3, 20, 15, "f");
    s.rect(3, 4, 18, 2, "s");
    s.set(4, 4, "g"); s.set(6, 4, "g"); s.set(8, 4, "g");
    s.rect(2, 6, 20, 1, "o");
    s.rect(3, 7, 5, 10, "s");
    s.rect(4, 9, 3, 1, "g");
    s.rect(4, 11, 3, 1, "g");
    s.rect(10, 9, 9, 1, "g");
    s.rect(10, 11, 7, 1, "g");
    s.rect(10, 13, 8, 1, "g");
    s.rect(10, 15, 3, 1, "W");
  },
  /** A fingerprint-like passkey: a person badge with a key. */
  passkey: (s: Sketch) => {
    s.sun(17.5, 5, 5);
    s.disc(8.5, 6.5, 3.8, "o");
    s.disc(8.5, 6.5, 2.8, "f");
    s.around(8.5, 19, (x, y, d) => { if (y >= 11 && y <= 17 && d <= 7.5) s.set(x, y, d > 6.5 ? "o" : "f"); });
    s.rect(1, 17, 15, 1, "o");
    s.disc(18.5, 12.5, 3.4, "o");
    s.disc(18.5, 12.5, 2.4, "W");
    s.set(18, 12, "f");
    s.rect(18, 15, 2, 5, "o");
    s.rect(20, 17, 1, 1, "o");
    s.rect(20, 19, 1, 1, "o");
  },
  /** A speech bubble with a spark: the assistant gateway. */
  gateway: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.box(2, 4, 18, 11, "f");
    s.rect(5, 15, 1, 1, "o"); s.rect(5, 14, 4, 1, "f");
    s.line(5, 15, 5, 18, "o");
    s.line(5, 18, 9, 14, "o");
    s.rect(6, 15, 3, 1, "f"); s.rect(6, 16, 2, 1, "f"); s.rect(6, 17, 1, 1, "f");
    s.rect(10, 6, 2, 7, "W");
    s.rect(8, 8, 6, 3, "W");
    s.rect(7, 9, 8, 1, "W");
    s.rect(16, 7, 1, 3, "g");
    s.rect(15, 8, 3, 1, "g");
  },
  /** A microphone with sound bars: transcription. */
  mic: (s: Sketch) => {
    s.sun(18, 5, 5);
    s.box(8, 1, 6, 11, "f");
    s.rect(10, 3, 2, 1, "g"); s.rect(10, 5, 2, 1, "g"); s.rect(10, 7, 2, 1, "g");
    s.rect(5, 8, 1, 4, "o");
    s.rect(16, 8, 1, 4, "o");
    s.rect(6, 12, 1, 1, "o"); s.rect(15, 12, 1, 1, "o");
    s.rect(7, 13, 8, 1, "o");
    s.rect(10, 14, 2, 3, "o");
    s.rect(7, 17, 8, 2, "o");
    s.rect(19, 10, 1, 5, "W");
    s.rect(21, 12, 1, 3, "W");
    s.rect(2, 11, 1, 4, "W");
  },
  /** A clock: scheduled tasks that run while you're away. */
  clock: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.disc(11, 10.5, 8.5, "o");
    s.disc(11, 10.5, 7.5, "f");
    s.dither(5, 13, 12, 4, "s");
    s.rect(10, 5, 2, 6, "o");
    s.rect(10, 10, 6, 2, "W");
    s.rect(10, 10, 2, 2, "o");
  },
  /** A window of rows and a small chart: the admin dashboard. */
  dashboard: (s: Sketch) => {
    s.sun(19, 4, 5);
    s.box(2, 3, 20, 15, "f");
    s.rect(2, 6, 20, 1, "o");
    s.rect(3, 4, 18, 2, "s");
    s.set(4, 4, "g"); s.set(6, 4, "g");
    s.rect(4, 13, 2, 3, "g");
    s.rect(7, 11, 2, 5, "g");
    s.rect(10, 9, 2, 7, "W");
    s.rect(14, 9, 6, 1, "g");
    s.rect(14, 11, 6, 1, "g");
    s.rect(14, 13, 4, 1, "g");
    s.rect(14, 15, 5, 1, "s");
  },
  /** A plug and socket: the management API and webhooks. */
  plug: (s: Sketch) => {
    s.sun(18, 5, 5);
    s.box(1, 7, 8, 7, "f");
    s.rect(9, 8, 3, 2, "o");
    s.rect(9, 11, 3, 2, "o");
    s.box(15, 6, 8, 9, "W");
    s.rect(15, 8, 2, 2, "f"); s.rect(15, 11, 2, 2, "f");
    s.rect(14, 8, 1, 2, "o"); s.rect(14, 11, 1, 2, "o");
    s.rect(3, 9, 3, 1, "g"); s.rect(3, 11, 2, 1, "g");
    s.dither(18, 8, 4, 5, "w");
  },
  /** An archive box with a note going in: backup. */
  backup: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.box(7, 1, 10, 9, "f");
    s.rect(9, 3, 6, 1, "g");
    s.rect(9, 5, 4, 1, "g");
    s.box(2, 8, 20, 4, "s");
    s.box(3, 11, 18, 8, "f");
    s.rect(9, 14, 6, 2, "W");
  },
  /** An envelope. Shared with the server's account pages. */
  mail: (s: Sketch) => {
    s.sun(19, 6, 5);
    s.box(2, 6, 19, 12, "f");
    s.line(2, 6, 11, 13, "o");
    s.line(20, 6, 11, 13, "o");
    s.dither(3, 14, 17, 3, "s");
    s.disc(11.5, 13.5, 2.2, "W");
  },
  /** A tick in a disc. Shared with the server's account pages. */
  check: (s: Sketch) => {
    s.disc(11.5, 10.5, 8.5, "o");
    s.disc(11.5, 10.5, 7.5, "W");
    s.dither(5, 4, 13, 4, "w");
    s.line(7, 10, 10, 13, "f");
    s.line(7, 11, 10, 14, "f");
    s.line(10, 13, 16, 7, "f");
    s.line(10, 14, 16, 8, "f");
  },
  /** A magnifying glass over lines of text: search. */
  search: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.rect(2, 4, 9, 1, "g");
    s.rect(2, 7, 6, 1, "g");
    s.rect(2, 16, 8, 1, "g");
    s.disc(11.5, 10, 5.6, "o");
    s.disc(11.5, 10, 4.4, "f");
    s.rect(9, 9, 5, 1, "W");
    s.rect(9, 11, 3, 1, "g");
    s.line(15, 14, 19, 18, "o");
    s.line(16, 14, 20, 18, "o");
    s.line(15, 15, 19, 19, "o");
  },
  /** Linked dots: the graph. */
  graph: (s: Sketch) => {
    s.sun(18, 5, 5);
    s.line(6, 6, 12, 11, "g");
    s.line(12, 11, 19, 8, "g");
    s.line(12, 11, 8, 16, "g");
    s.line(12, 11, 18, 16, "g");
    s.disc(6, 6, 2.6, "o"); s.disc(6, 6, 1.6, "f");
    s.disc(19.5, 8, 2.6, "o"); s.disc(19.5, 8, 1.6, "f");
    s.disc(8, 16.5, 2.6, "o"); s.disc(8, 16.5, 1.6, "f");
    s.disc(18.5, 16.5, 2.2, "o"); s.disc(18.5, 16.5, 1.2, "f");
    s.disc(12.5, 11.5, 3.4, "o"); s.disc(12.5, 11.5, 2.4, "W");
  },
  /** Three swatches: themes and appearance. */
  palette: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.box(2, 5, 9, 11, "f");
    s.rect(4, 7, 5, 2, "g");
    s.rect(4, 11, 3, 1, "s");
    s.box(8, 7, 9, 11, "s");
    s.rect(10, 9, 5, 2, "g");
    s.box(14, 9, 9, 10, "W");
    s.dither(15, 10, 7, 3, "w");
    s.rect(16, 15, 5, 1, "o");
  },
  /** An open book: reference. */
  book: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.box(1, 5, 11, 12, "f");
    s.box(11, 5, 12, 12, "f");
    s.rect(3, 8, 6, 1, "g");
    s.rect(3, 10, 6, 1, "g");
    s.rect(3, 12, 4, 1, "g");
    s.rect(14, 8, 6, 1, "g");
    s.rect(14, 10, 6, 1, "g");
    s.rect(14, 12, 3, 1, "W");
    s.rect(1, 17, 22, 1, "o");
    s.rect(11, 18, 2, 1, "o");
  },
  /** A jar with coins in it: the swear jar. */
  jar: (s: Sketch) => {
    s.sun(18.5, 4.5, 5);
    s.rect(11, 0, 2, 2, "W");
    s.box(6, 3, 12, 3, "s");
    s.rect(10, 4, 4, 1, "o");
    s.box(4, 6, 16, 13, "f");
    s.rect(6, 7, 1, 3, "s");
    s.rect(5, 12, 14, 6, "W");
    s.rect(7, 11, 9, 1, "W");
    s.rect(10, 10, 4, 1, "W");
    s.rect(6, 14, 5, 1, "w");
    s.rect(12, 15, 5, 1, "w");
    s.rect(7, 16, 4, 1, "w");
  },

  /** A buoy on calm water: the Open water theme. */
  buoy: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.rect(11, 2, 1, 4, "o");
    s.rect(10, 2, 3, 1, "W");
    s.box(9, 5, 5, 3, "f");
    s.box(8, 7, 7, 4, "W");
    s.rect(9, 8, 5, 1, "f");
    s.box(6, 10, 11, 4, "f");
    s.rect(7, 11, 9, 1, "g");
    s.rect(0, 14, 24, 1, "s");
    s.rect(3, 13, 3, 1, "s"); s.rect(17, 13, 4, 1, "s");
    s.rect(2, 16, 5, 1, "g"); s.rect(11, 16, 7, 1, "g");
    s.rect(6, 18, 4, 1, "g"); s.rect(15, 18, 6, 1, "g");
  },
  /** A cup on a stand: achievements. */
  trophy: (s: Sketch) => {
    s.sun(18.5, 5, 5);
    s.ring(5, 7.5, 3, "o");
    s.ring(19, 7.5, 3, "o");
    s.box(6, 3, 12, 8, "W");
    s.around(12, 7, (x, y, d) => { if (y >= 10 && d <= 6.5) s.set(x, y, d > 5.5 ? "o" : "W"); });
    s.dither(7, 4, 4, 4, "w");
    s.box(11, 13, 2, 3, "f");
    s.box(7, 16, 10, 3, "f");
    s.rect(9, 17, 6, 1, "g");
  },
} satisfies Record<string, (s: Sketch) => void>;

/** The small illustrations there are. */
export type ArtName = keyof typeof ARTS;

/** One of the small illustrations, ready to print. */
export function art(name: ArtName): PixelArt {
  const s = new Sketch();
  ARTS[name](s);
  return s.print();
}

// ---------- The server scene (the /self-host hero) ---------- //

/** Size of the scene in art pixels. Everything stands on the bottom row. */
const SCENE_W = 96;
const SCENE_H = 40;

/** A small cloud: a flat base with two bumps. */
function cloud(s: Sketch, x: number, y: number): void {
  s.rect(x + 3, y, 4, 1, "s");
  s.rect(x + 1, y + 1, 9, 1, "s");
  s.dither(x, y + 2, 12, 1, "s");
}

/** A rectangle of the scene, for the parts the page animates. */
export interface Spot { x: number; y: number; w: number; h: number; ink: Ink }

/**
 * The server in front of the sun: three rack units with a lock on the middle one, a laptop on the
 * left and a browser window on the right, each joined to it by a dotted line. It has no ground of
 * its own; the page stands it on the ridge between two sections.
 *
 * Returned in layers so the page can animate without redrawing: the still scene, the lights that
 * blink, and the dots that travel along each line.
 */
export function serverScene(): { scene: PixelArt; lights: Spot[]; dots: Spot[] } {
  const s = new Sketch(SCENE_W, SCENE_H);
  const floor = SCENE_H;

  // Sky: the sun behind the rack, two clouds
  s.sun(60, 17, 15);
  cloud(s, 9, 6);
  cloud(s, 76, 3);

  // The rack: a cap, three units, feet
  const x = 32, w = 32, top = floor - 31;
  s.box(x + 1, top, w - 2, 3, "s");
  s.unit(x, top + 2, w, 9);
  s.unit(x, top + 10, w, 9, "g");
  s.unit(x, top + 18, w, 9);
  s.rect(x + 2, floor - 4, 4, 4, "o");
  s.rect(x + w - 6, floor - 4, 4, 4, "o");
  // A lock on the middle unit: what it stores is sealed
  const ly = top + 12;
  s.rect(x + 2, ly, 6, 5, "f");
  s.rect(x + 3, ly, 1, 2, "o");
  s.rect(x + 6, ly, 1, 2, "o");
  s.rect(x + 4, ly, 2, 1, "o");
  s.rect(x + 2, ly + 2, 6, 4, "W");
  s.rect(x + 4, ly + 3, 2, 2, "o");

  // A laptop on the left: the app
  s.box(6, floor - 13, 15, 11, "f");
  s.rect(8, floor - 10, 7, 1, "g");
  s.rect(8, floor - 8, 9, 1, "g");
  s.rect(8, floor - 6, 4, 1, "W");
  s.box(3, floor - 3, 21, 3, "s");
  s.rect(11, floor - 2, 5, 1, "g");

  // A browser window on the right: the web editor
  s.box(73, floor - 15, 19, 15, "f");
  s.rect(74, floor - 14, 17, 2, "s");
  s.set(75, floor - 14, "g"); s.set(77, floor - 14, "g"); s.set(79, floor - 14, "g");
  s.rect(73, floor - 12, 19, 1, "o");
  s.rect(75, floor - 9, 9, 1, "g");
  s.rect(75, floor - 7, 12, 1, "g");
  s.rect(75, floor - 5, 7, 1, "g");
  s.rect(75, floor - 3, 4, 1, "W");

  // Dotted lines from each to the rack
  const wire = floor - 10;
  const dots: Spot[] = [];
  for (let i = 23; i < x - 1; i += 2) { s.set(i, wire, "g"); dots.push({ x: i, y: wire, w: 1, h: 1, ink: "W" }); }
  for (let i = x + w + 1; i < 73; i += 2) { s.set(i, wire, "g"); dots.push({ x: i, y: wire, w: 1, h: 1, ink: "W" }); }

  return {
    scene: s.print(),
    lights: [
      { x: x + 5, y: top + 5, w: 2, h: 2, ink: "W" },
      { x: x + 5, y: top + 21, w: 2, h: 2, ink: "W" },
    ],
    dots,
  };
}
