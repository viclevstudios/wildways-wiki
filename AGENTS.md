# Wildways Wiki instructions

## Purpose

This repository is the static documentation website for the Wildways Minecraft Fabric mod. It is intentionally separate from the mod source code. Do not edit the mod repository from this project.

## Stack

- Astro with Starlight
- Markdown/MDX content in `src/content/docs/`
- Static output only; no database, API, or backend
- Cloudflare Pages-compatible build output in `dist/`

## Content conventions

- Write the primary documentation in clear English.
- Keep one item, block, or mechanic per Markdown page once detailed documentation is needed.
- Put new pages in the appropriate `wiki/items`, `wiki/blocks`, `wiki/mechanics`, or `wiki/changelog` folder.
- Include concise frontmatter: `title` and `description`.
- Update the relevant category index and `astro.config.mjs` navigation when adding a page that readers should discover.
- Write factually. Mark unimplemented or provisional features clearly; do not invent gameplay details.

## Design conventions

- Maintain the calm, warm, vanilla-adjacent visual language: moss, stone, paths, dusk, and exploration.
- Keep the experience accessible, fast, responsive, and readable on mobile.
- Prefer simple CSS and native Astro/Starlight features over client-side JavaScript.

## Validation

After any content, style, or configuration change, run:

```sh
npm run build
```
