---
title: Structure Loot
description: Structure loot probabilities for chests, archaeology, trap dispensers, and Trial Chamber vaults.
sidebar:
  order: 1
---

These tables list the structure loot added or changed by Wildways under the default settings. **Stack size** is the quantity from a successful roll. **Weight** determines an entry’s relative chance within its pool. **Chance per chest** is the probability of finding at least one of the item after all rolls. Average item counts include containers without the item. The search average is the expected number of containers to check before the first find.

## Custom structures and containers

| Source | Wildways loot |
| --- | --- |
| [Quarantine Grounds](/wiki/worldgen/quarantine-grounds/#generated-loot) | Full loot tables for anchor, grave, hospital, and ruins chests and the secret nest. Includes [Endermite Shell chances per container](/wiki/items/endermite-shell/#generated-loot) and the chance of a common enchanted book in the optional bunker. |
| [Ocean Monument wing chests](/wiki/worldgen/ocean-monuments/#generated-loot) | 2–4 supply rolls and an independent **1 in 3** chance for a Depth Strider book per chest. |
| [Jungle Pyramid trap dispensers](/wiki/worldgen/jungle-pyramids/#trap-dispensers) | Poison, Turtle, or Explosive Arrows, **1 in 3** for each type. The dispenser chooses one type. |
| [Spawner dungeons](/wiki/worldgen/spawner-dungeons/) | **25%** for Protection per chest. Zombie, spider, and skeleton rooms also roll independently for Smite, Bane of Arthropods, and Power respectively (**25%** for the matching book). |

## Eyes and materials in chests

| Source | Item | Stack size | Weight | Chance per chest | Avg. items per chest | Avg. chests to search |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| Igloo basement chest | Eye of Ice | 1 | 1/1 | 100% | 1.000 | 1.0 |
| Snowy village house chest | Eye of Ice | 1 | 1/10 | 10.0% | 0.100 | 10.0 |
| [Jungle Pyramid chest](/wiki/worldgen/jungle-pyramids/) | Eye of the Tiger | 1 | 1/2 | 50.0% | 0.500 | 2.0 |
| [Bastion treasure chest](/wiki/worldgen/bastion-remnants/#loot-and-mobs) | [Volcanite](/wiki/items/volcanite/) | 1–2 | 3/20 | 15.0% | 0.225 | 6.7 |
| Bastion bridge, hoglin stable, or housing chest | [Volcanite](/wiki/items/volcanite/) | 1–2 | 1/20 | 5.0% | 0.075 | 20.0 |

See [Eyes of Ender](/wiki/features/eyes-of-ender/#finding-the-eyes) for sources outside chests and [Bastion Remnants](/wiki/worldgen/bastion-remnants/) for the skull and Piglin Brute drops.

## Enchanted books in chests

### Single-roll book pools

Each row represents an enchanted book. The three books listed for a shared Mineshaft, Outpost, or Mansion roll are mutually exclusive. In a Mansion, Sharpness has its own roll. At a Ruined Portal, Fire Aspect and Flame share a roll.

| Source | Item | Stack size | Weight | Chance per chest | Avg. items per chest | Avg. chests to search |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| Buried Treasure or shipwreck treasure chest | Aqua Affinity or Respiration | 1 | 1/3 | 33.3% | 0.333 | 3.0 |
| Ocean Ruin chest, large or small | Channeling, Impaling, Loyalty, or Riptide | 1 | 1/4 | 25.0% | 0.250 | 4.0 |
| Igloo basement chest | Frost Walker | 1 | 1/4 | 25.0% | 0.250 | 4.0 |
| Snowy village house chest | Frost Walker | 1 | 1/8 | 12.5% | 0.125 | 8.0 |
| Village weaponsmith chest | Sharpness | 1 | 1/2 | 50.0% | 0.500 | 2.0 |
| Mineshaft chest minecart | Efficiency | 1 | 3/20 | 15.0% | 0.150 | 6.7 |
| Mineshaft chest minecart | Fortune | 1 | 1/20 | 5.0% | 0.050 | 20.0 |
| Mineshaft chest minecart | Silk Touch | 1 | 1/20 | 5.0% | 0.050 | 20.0 |
| Pillager Outpost chest | Multishot | 1 | 1/10 | 10.0% | 0.100 | 10.0 |
| Pillager Outpost chest | Piercing | 1 | 1/10 | 10.0% | 0.100 | 10.0 |
| Pillager Outpost chest | Quick Charge | 1 | 1/10 | 10.0% | 0.100 | 10.0 |
| Woodland Mansion chest | Multishot | 1 | 5/100 | 5.0% | 0.050 | 20.0 |
| Woodland Mansion chest | Piercing | 1 | 5/100 | 5.0% | 0.050 | 20.0 |
| Woodland Mansion chest | Quick Charge | 1 | 5/100 | 5.0% | 0.050 | 20.0 |
| Woodland Mansion chest | Sharpness | 1 | 1/4 | 25.0% | 0.250 | 4.0 |
| Ruined Portal chest | Fire Aspect | 1 | 1/5 | 20.0% | 0.200 | 5.0 |
| Ruined Portal chest | Flame | 1 | 1/5 | 20.0% | 0.200 | 5.0 |
| Nether Fortress chest | Fire Protection | 1 | 1/5 | 20.0% | 0.200 | 5.0 |
| Bastion housing chest | Soul Speed | 1 | 8/87 | 9.2% | 0.092 | 10.9 |
| End City treasure chest | Mending | 1 | 1/10 | 10.0% | 0.100 | 10.0 |

### Multiple-roll book pools

These containers can select a book entry on multiple rolls. Both Ancient City book entries are part of the same pool.

| Chest | Rolls | Book | Stack size | Weight | Chance per chest | Avg. books per chest | Avg. chests to search |
| --- | ---: | --- | ---: | --- | ---: | ---: | ---: |
| [Ancient City](/wiki/worldgen/ancient-cities/) | 5–10 | Swift Sneak | 1 | 2/83 | 16.6% | 0.181 | 6.0 |
| Ancient City | 5–10 | Book from the Ancient City pool | 1 | 5/83 | 36.9% | 0.452 | 2.7 |
| Desert Pyramid | 2–4 | Book from the general pool | 1 | 20/247 | 22.2% | 0.243 | 4.5 |
| [Jungle Pyramid](/wiki/worldgen/jungle-pyramids/) | 2–6 | Book from the general pool | 1 | 1/89 | 4.4% | 0.045 | 22.7 |
| [Stronghold corridor](/wiki/worldgen/strongholds/) | 2–3 | Book from the general pool | 1 | 1/101 | 2.5% | 0.025 | 40.7 |
| Stronghold crossing | 1–4 | Book from the general pool | 1 | 1/62 | 4.0% | 0.040 | 25.2 |
| Stronghold library | 2–10 | Book from the general pool | 1 | 10/52 | 67.8% | 1.154 | 1.5 |

The general pool uses the game's random-loot enchantments. The Ancient City pool contains Unbreaking, Mending, Protection, Fire Protection, Blast Protection, Projectile Protection, Thorns, Feather Falling, Efficiency, Fortune, Silk Touch, Sharpness, Smite, Bane of Arthropods, Knockback, Looting, Sweeping Edge, Lunge, Power, Punch, Infinity, Density, and Breach.

[Enchanted Books](/wiki/items/enchanted-books/) lists additional sources, including trading, mob drops, and crafting.

## Archaeology

| Source | Item | Stack size | Weight | Chance per block | Avg. items per block | Avg. blocks to search |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| Desert Pyramid or desert well suspicious sand | Protection book | 1 | 8/80 | 10.0% | 0.100 | 10.0 |
| Desert well suspicious sand | Desert Pyramid Map | 1 | — | 25.0% | 0.250 | 4.0 |
| Warm or cold Ocean Ruin archaeology | Channeling, Impaling, Loyalty, or Riptide book | 1 | 45/300 | 15.0% | 0.150 | 6.7 |
| Trail Ruins common suspicious gravel | Lost Eye | 1 | 1800/42300 | 4.3% | 0.043 | 23.5 |
| Trail Ruins common suspicious gravel | Efficiency book | 1 | 2115/42300 | 5.0% | 0.050 | 20.0 |
| Trail Ruins common suspicious gravel | Unbreaking book | 1 | 2115/42300 | 5.0% | 0.050 | 20.0 |

The Desert Pyramid Map figures apply when a valid destination is found. The map can replace any result except Protection. The Lost Eye, Efficiency, and Unbreaking entries in Trail Ruins share one roll.

## Trial Chamber vaults

A vault can draw from several reward pools. The figures apply to one draw from the named pool. The entries in each main rare pool share one draw, and the random loot enchantment has a separate roll.

| Reward pool | Item | Stack size | Weight | Chance per pool draw | Avg. items per pool draw | Avg. draws to find |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| Normal or ominous common | Random applicable enchantment | 1 | 1/10 | 10.0% | 0.100 | 10.0 |
| Normal rare | Sharpness, Bane of Arthropods, Efficiency, Fortune, Silk Touch, or Feather Falling | 1 | 2/23 | 8.7% | 0.087 | 11.5 |
| Normal rare | Riptide, Loyalty, Channeling, Impaling, or Mending | 1 | 2/23 | 8.7% | 0.087 | 11.5 |
| Ominous rare | Density or Breach | 1 | 3/30 or 3/28 | 10.2% | 0.102 | 9.8 |
| Ominous rare | Knockback, Punch, Smite, Looting, or Multishot | 1 | 2/30 or 2/28 | 6.8% | 0.068 | 14.7 |
| Ominous rare | Wind Burst I | 1 | 2/30 when eligible | 5.0% | 0.050 | 20.0 |
| Either rare reward | Random loot enchantment | 1 | 1/10 | 10.0% | 0.100 | 10.0 |

The common book roll is available when the vault book option is enabled, as it is by default. Wind Burst has a 75% chance to enter its pool. Without Wind Burst, the pool has a total weight of 28. With it, the total is 30.

## Explorer maps in structures

The figures apply when a valid destination is found. Each map has a separate chance check.

| Source | Item | Stack size | Weight | Chance per container | Avg. items per container | Avg. containers to search |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| [Quarantine Grounds anchor chest](/wiki/worldgen/quarantine-grounds/#anchor-chests) | Trail Ruins Map | 1 | — | 33.3% | 0.333 | 3.0 |
| [Spawner dungeon chest](/wiki/worldgen/spawner-dungeons/#generated-loot) | Mineshaft Map | 1 | — | 25.0% | 0.250 | 4.0 |
| Abandoned camp chest or Mineshaft chest minecart | Map to a registered spawner dungeon within 1,024 blocks | 1 | — | 25.0% | 0.250 | 4.0 |
| Snowy village house chest | Igloo Map | 1 | — | 30.0% | 0.300 | 3.3 |
| Trial Chamber supply chest | Ancient City Map | 1 | — | 25.0% | 0.250 | 4.0 |

See [Explorer Maps](/wiki/items/explorer-maps/) for other map sources and how to copy a filled map.

## Related Topics

- [Enchanted Books](/wiki/items/enchanted-books/)
- [Eyes of Ender](/wiki/features/eyes-of-ender/)
- [Explorer Maps](/wiki/items/explorer-maps/)
- [Worldgen overview](/wiki/worldgen/)
