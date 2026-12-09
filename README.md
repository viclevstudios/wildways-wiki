# Wildways Wiki

The public documentation site for **Wildways**, a Fabric mod that makes Minecraft survival slower, warmer, and more exploratory.

## What is here?

- `/` is the custom Wildways landing page.
- `/wiki/` is the Starlight-powered documentation area.
- Wiki content lives in `src/content/docs/` as Markdown. Features, Items, Mobs, and Worldgen populate their sidebar groups from their folders.

## Writing a new page

1. Choose the right folder under `src/content/docs/wiki/`: `features/` for gameplay guides, `items/` for items and blocks, `mobs/` for creature changes, `worldgen/` for generation and structure loot, or `changelog/` for release notes.
2. Copy the closest existing Markdown file and give it a clear, lowercase filename with hyphens.
3. Update its frontmatter (`title` and `description`) and write the page in English.
4. Link the page from its category's `index.md`. Category pages appear automatically in the sidebar. Release notes can be linked from the changelog index.
5. Run the build before publishing.

See [Writing for the wiki](src/content/docs/wiki/writing-for-the-wiki.md) for editing conventions.

## Local development

Use Node.js 22 or later.

```sh
npm install
npm run dev
```

Open the local URL printed by Astro. The production check is:

```sh
npm run build
```

## Cloudflare Pages

This is a fully static Astro site. In Cloudflare Pages, connect this repository and use:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | `22` |

No database, server runtime, or environment variables are needed. Every push to the selected production branch can deploy the website.

## Project structure

```text
src/
  content/docs/       Markdown wiki content
  pages/index.astro   Landing page at /
  styles/             Shared visual design
astro.config.mjs      Navigation and Starlight configuration
```
