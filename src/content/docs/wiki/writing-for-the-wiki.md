---
title: Writing for the wiki
description: Editorial conventions for contributing to the Wildways Wiki.
---

Wiki articles describe Wildways mechanics in clear, direct language. Start by identifying the subject and explaining what it does, then cover how it is obtained, used, or encountered.

## Keep pages useful

- Write in English and address the player directly when it helps.
- Lead with what a feature is for, then explain how it works.
- Prefer short sections, lists, and links over a long wall of text.
- Record exact recipes, values, and compatibility information only after they are confirmed in a release.
- Add a page instead of making a category page overly long.

## Where content belongs

| If it is… | Add it under… |
| --- | --- |
| A guide to a gameplay system or related changes | `features/` |
| An item, ingredient, tool, or placeable block | `items/` |
| A mob's behavior, drops, or trades | `mobs/` |
| A structure, an ore deposit, or a change to generated loot | `worldgen/` |
| A release note | `changelog/` |

Link each new page from its category index. Features, Items, Mobs, and Worldgen are added to the sidebar automatically. Use `sidebar.order` in the frontmatter to set a specific position.

## Recipes and loot

Use an **Obtaining** section where applicable, with headings such as **Crafting**, **Generated loot**, or **Trading**. In crafting tables, give the ingredient quantities, recipe image, and result count. If the correct image is pending, mark the existing image as a placeholder and describe the shaped recipe in text.

Store images in `src/assets/` and give each image alt text that identifies the recipe. For structure loot, list stack size, pool weight, chance per container, average items per container, and the average number of containers to search. State the number of rolls in each pool. Link to the corresponding structure, mob, or item page.

Loot tables with **Stack size**, **Weight**, **Chance per …**, and **Avg. …** columns are automatically collapsible. For separate pools, use headings such as **Weight: Common (4–8 rolls)** and **Weight: Treasure (2–3 rolls)**.

## Related topics

A **Related Topics** section is optional. Place it at the end of the page and link to articles that explain a relevant mechanic, source, or use.

```md
## Related Topics

- [Biome Compass](/wiki/items/biome-compass/)
- [Transport & Exploration](/wiki/features/transport-and-exploration/)
```

The wiki automatically styles this section as a group of related links. Include it only when the links help readers continue looking up the subject.
