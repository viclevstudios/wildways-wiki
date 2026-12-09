---
title: WildWays Quest Book
description: The in-game quest book, chapter progression, and experience rewards.
sidebar:
  order: 28
---

The WildWays Quest Book is an item that displays available quests and tracks the player’s progress. A player receives one copy and unlocks its recipe the first time they join a world with Wildways installed. This also applies to worlds created before the mod was installed.

## Getting a copy

Additional copies can be crafted at a Crafting Table. The recipe accepts any combination of leaf types.

| Ingredients | Crafting recipe | Result |
| --- | --- | --- |
| 4 × Iron Nugget, 4 × Any Leaves, 1 × Book | ![Crafting recipe for WildWays Quest Book](../../../../assets/wildways_quest_book.png) | 1 × WildWays Quest Book |

## Using the book

Using the book opens the chapter overview. Selecting a chapter and a quest displays the quest description and progress. The view can be panned by dragging and zoomed by scrolling. A completed quest can also be opened from its chat announcement, even if the player is carrying no Quest Book.

Lines between quests show their suggested order. A quest completes as soon as its conditions are met, regardless of earlier quests. Progress is stored per player in each world and appears in any copy of the book. The server hides unavailable quests and chapters with no available quests. Re-enabling a feature restores its quests and their saved progress.

## Chapters

| Chapter | What it follows |
| --- | --- |
| Tails of a Parasite | [Survival Quests](/wiki/items/survival-quests/#tails-of-a-parasite) covers Endermites, Quarantine Grounds, nests, bricks, and Unease. |
| The Secrets of Cooking | [Survival Quests](/wiki/items/survival-quests/#the-secrets-of-cooking) covers farming, fishing, and optional Animal Weights quests. |
| Beyond the Trail | [Exploration & End Quests](/wiki/items/exploration-and-end-quests/#beyond-the-trail) covers maps, navigation tools, and Elytra. |
| The Key to powerful Elements | [Equipment & Enchanting Quests](/wiki/items/equipment-and-enchanting-quests/#the-key-to-powerful-elements) covers smithing and fletching. |
| Legends of the Lost Arts | [Equipment & Enchanting Quests](/wiki/items/equipment-and-enchanting-quests/#legends-of-the-lost-arts) covers runes, the catalyst, and Mending. |
| The Alchemist’s Shelf | [Brewing & Wither Quests](/wiki/items/brewing-and-boss-quests/) covers potions and tipped-arrow batches. |
| The Story of a Collector | [Exploration & End Quests](/wiki/items/exploration-and-end-quests/#the-story-of-a-collector) covers the portal eyes and opening the End. |
| A Monster with three heads | [Brewing & Wither Quests](/wiki/items/brewing-and-boss-quests/#a-monster-with-three-heads) covers skulls, summoning, and defeating the Wither. |

## Quest rewards

Each quest grants **25 XP points** by default. Rewards are granted once per player per world. Quests that appear in multiple chapters share progress and a single reward. The Eye of the Endermite quest, for example, appears in both Tails of a Parasite and The Story of a Collector.

The singleplayer host or server can change rewards in `config/wildways-quests.json`. The file is loaded when the world is reopened or the server restarts. Individual rewards use the **Reward key** from the quest tables. A quest worth zero experience still displays completion feedback.

```json
{
  "defaultXp": 25,
  "questXp": {
    "activate_end_portal": 75,
    "packed_nest": 50,
    "read_clock": 0
  }
}
```

The example changes the reward of individual quests. All three use the 25-point default on a fresh installation.

## Advancements

Wildways adds the following entries to Minecraft’s Advancements screen. Some share triggers with Quest Book tasks.

| Advancement | How to earn it |
| --- | --- |
| Upgrades people, upgrades! | Refine a piece of Iron armor with Gold, Amethyst, or Quartz. |
| Supreme Alchemist | Drink a Potion of Supreme Night Vision. |
| Solar Powered | Stand within eight blocks of a Light Sensor while it powers an adjacent comparator. |
| Shulkerbox lite | Carry an Endermite Nest containing at least one item. |
| Revenge | Hit a Creeper with an Explosive Arrow. |
| This is Private Property! | Land a catch with bait while your bobber is inside a village. |

## Related Topics

- [Getting started](/wiki/getting-started/)
- [XP](/wiki/features/xp/)
- [Recipe Discovery](/wiki/items/recipe-discovery/)
- [Datapacks & Resource Packs](/wiki/features/configuration/#datapacks--resource-packs)
