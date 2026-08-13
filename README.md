# Wildways Wiki

The public documentation site for **Wildways**, a Fabric mod that makes Minecraft survival slower, warmer, and more exploratory.

## What is here?

- `/` is the custom Wildways landing page.
- `/wiki/` is the Starlight-powered documentation area.
- Wiki content lives in `src/content/docs/` as Markdown. Add a page, then link it in `astro.config.mjs` when it should appear in the sidebar.

## Writing a new page

1. Choose the right folder: `wiki/items/`, `wiki/blocks/`, `wiki/mechanics/`, or `wiki/changelog/`.
2. Copy the closest existing Markdown file and give it a clear, lowercase filename with hyphens.
3. Update its frontmatter (`title` and `description`) and write the page in English.
4. Add the page to the relevant section in `astro.config.mjs` if it should be navigable from the sidebar.
5. Run the build before publishing.

The four category index pages contain short templates and conventions. Keeping one game feature per page makes future updates, links, and changelog entries easy to manage.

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
