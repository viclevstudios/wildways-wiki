---
title: Food
description: Fishing, crop quality, and livestock care with Animal Weights.
sidebar:
  order: 9
---

Wildways changes fishing and farming through a fishing minigame, bait, improved farmland, and higher-quality food. The optional Animal Weights mod adds livestock habitat and weight mechanics.

## Fishing

By default, the wait for a bite is 25% shorter and the window to reel in after a bite is 50% longer. In clear, unobstructed water without Lure, a bite takes about 15 seconds on average.

### Landing a catch

Reeling in after a bite starts a five-second round. The player follows a horizontally moving target with the mouse. Time in the green zone counts in full, time in the yellow zone counts for half, and time outside both zones adds nothing. The displayed chance is based on the score so far. The score for the full round determines the chance of landing the catch. Staying in the green zone for the entire round gives a 100% chance.

Pressing Escape or either Shift key releases the catch. Bait is consumed when a bite occurs, even if the catch is missed or released. Reeling in before a bite consumes no bait.

### Choosing bait

Crafting one [bait](/wiki/items/fishing-bait/) with a fishing rod adds sixteen charges while preserving the rod’s enchantments, durability, and other properties. Applying the same bait refills the charges, and applying a different bait replaces the current type.

| Bait | Effect |
| --- | --- |
| Beetroot Dough | Moves up to five percentage points of catch chance from junk to fish. Eligible fish gain the Rich quality. |
| Candied Bait | Makes the round three seconds long and widens green and yellow by 50%. The target moves at normal speed. Junk odds are halved. |
| Amethyst Blinker | Doubles the treasure chance in open water. |

Luck of the Sea also changes the probabilities of fish, junk, and treasure. Open-water treasure rolls in a jungle or regular swamp can yield an [Explorer Map](/wiki/items/explorer-maps/).

### Rich Fish

Rich Fish have gold sparkles and retain their quality when cooked. They provide 30% more saturation than ordinary fish of the same kind. Pufferfish do not have a Rich variant. A full hunger icon represents two hunger points.

| Rich Fish | Hunger points | Hunger icons |
| --- | ---: | ---: |
| Raw Cod or Raw Salmon | 3 | 1½ |
| Tropical Fish | 2 | 1 |
| Cooked Cod | 7 | 3½ |
| Cooked Salmon | 8 | 4 |

## Farming

Hoe material affects natural crop growth, Pitcher Plants provide irrigation, and mature Sniffer plants help produce Gold-Ripened crops. The values in this section use the default settings.

### Tilling and growth

Farmland stores the tier of the last hoe used on it. Both ordinary and Compost Farmland can be tilled again with another hoe. Farmland with no stored tier uses the Iron growth rate.

| Hoe | Natural growth multiplier |
| --- | ---: |
| Wood | 0.7× |
| Stone | 0.8× |
| Copper | 0.9× |
| Iron or farmland with no stored hoe tier | 1.0× |
| Quartz, Amethyst, or Gold | 1.2× |
| Diamond or Volcanite | 1.4× |
| Netherite | 1.6× |

### Sniffer plants and compost

A Sniffer is equally likely to dig up Torchflower Seeds, a Pitcher Pod, or Horsetail.

- **Torchflowers** grow in darkness. Mature flowers and potted Torchflowers emit light level 9.
- **Pitcher Crops and placed Pitcher Plants** irrigate a 7 × 7 square centered on the block below their lower half. Keep the farmland at the same level as the block supporting the plant. A growing Pitcher Crop already waters nearby farmland.
- **Horsetail** can be planted on farmland and harvested for more [Horsetail](/wiki/items/horsetail/).

Sniffer plants and their planting items produce [Compost](/wiki/items/compost/) when added to an empty composter. Ordinary compostable materials can be processed in a separate batch to make Bone Meal. Placed Compost can be tilled into Compost Farmland, which improves some harvests. A mature Pitcher Crop on Compost Farmland yields two pods even with Fortune.

### Starting Gold-Ripened crops

1. Plant Wheat, Beetroot, Carrots, Potatoes, Sweet Berries, Melon Seeds, or Pumpkin Seeds next to a mature Pitcher Crop or a mature Torchflower growing on farmland. Use a directly adjacent block on the same level.
2. Let natural growth or bee pollination finish the crop. This last growth step has a **2.5%** chance on ordinary farmland and a **4%** chance on Compost Farmland to produce Gold-Ripened planting stock. Finishing the initial crop with bone meal skips this roll.
3. Harvest the marked crop and replant the Gold-Ripened seed, crop item, or berry. Its crops grow taller, keep their quality when harvested, and can be grown with bone meal. Gold-Ripened melons and pumpkins retain their normal block appearance.

Gold-Ripened ingredients have a gold marker and sparkle. A recipe produces a Gold-Ripened result when every ingredient that supports this quality is Gold-Ripened. If any eligible ingredient is ordinary, the result is ordinary. Other ingredients, such as a Bowl, have no effect on quality.

### Gold-Ripened food values

The table gives hunger and saturation values for Gold-Ripened food. A full hunger icon represents two hunger points.

| Food | Hunger points | Saturation |
| --- | ---: | ---: |
| Bread or Baked Potato | 6 | 8 |
| Cookie or one Cake slice | 3 | 0.6 |
| Carrot | 4 | 5 |
| Golden Carrot | 7 | 16 |
| Potato | 2 | 1 |
| Rabbit Stew | 12 | 15 |
| Beetroot | 2 | 2 |
| Beetroot Soup | 9 | 12 |
| Melon Slice | 3 | 2 |
| Pumpkin Pie | 10 | 7 |
| Sweet Berries | 3 | 1 |

## Animal Weights

Animal Weights is a separate mod that assigns a weight score to tracked animals. Healthy animals can gain weight over time. Heavier animals grant more loot rolls and base experience, and sick animals cannot breed. [Animal Weights project documentation](https://github.com/Leclowndu93150/Animal-Weights#what-it-does)

### Looking after livestock

Herbivores need light, accessible water, grass or moss for grazing, and sufficient space away from animals of the same species. A **Magnifying Glass** crafted from a Spyglass and Paper displays an animal’s current weight and which habitat checks it passes. Habitat requirements vary by diet. [Animal Weights habitat and inspection guide](https://github.com/Leclowndu93150/Animal-Weights#how-weight-changes)

### Wildways quests

A compatible Animal Weights installation adds four tasks to **The Secrets of Cooking**. These cover hunting livestock, crafting a Magnifying Glass, inspecting an animal in a suitable habitat, and hunting an adult at weight **8**. **Happy Animals** completes when a player uses the Magnifying Glass on eligible livestock that passes the habitat checks. [Animal Weights quests](/wiki/items/quest-book/#animal-weights)

## Related Topics

- [Fishing Bait](/wiki/items/fishing-bait/)
- [Explorer Maps](/wiki/items/explorer-maps/)
- [Compost](/wiki/items/compost/)
- [Sniffer](/wiki/mobs/sniffer/)
- [Survival Quests](/wiki/items/quest-book/#tails-of-a-parasite)
- [Modpack](/wiki/features/modpack/#animal-weights)
