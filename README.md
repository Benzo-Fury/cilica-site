# cilica.si

The landing page for [Cilica](https://github.com/Benzo-Fury/cilica), a private, local-first notes app. Live at [cilica.si](https://cilica.si).

Built with [Astro](https://astro.build) (static output) and React islands.

## Develop

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # static site in dist/
bun run check    # typecheck
```

## Docs

The docs at `/docs/` are Markdown files in `src/docs/<part>/<slug>.md`, each with a `title` and `description` in its front matter. Add a page to the sidebar in `src/lib/docs/nav.ts`; the build stops if a file and the sidebar disagree. The block components a page can use are described in `design/docs-draft/docs-components.md`.

## Deploy

Pushes to `main` build and publish to GitHub Pages via `.github/workflows/deploy.yml`. The custom domain is set by `public/CNAME`.
