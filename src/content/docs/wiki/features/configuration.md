---
title: Configuration
description: Wildways settings, default values, datapack overrides, and Quest Book resource packs.
sidebar:
  order: 13
---

Wildways stores its settings in `config/wildways.json` in the instance directory. The file can be edited directly or through **Mods → WildWays → Configure** if Mod Menu is installed. **Save** writes the local file. Restart Minecraft or the dedicated server to apply the changes.

## Edit an instance or server

The file can contain only the settings being overridden. Omitted values use the defaults listed below. Values of the wrong type or outside the allowed range fall back to their defaults and are logged. Malformed or unreadable files remain available for correction.

The following example disables the fishing minigame and allows duplicate eyes in the End Portal.

```json
{
  "fishing": { "minigame": false },
  "endPortal": { "distinctEyes": false }
}
```

## Multiplayer and existing worlds

Singleplayer uses the local instance file for all worlds. A dedicated server uses its own file and sends its feature switches to players when they join. Players set the `client` section locally.

The following settings are read locally by both the dedicated server and its clients. Distribute matching values to players when changing them.

| Section | Values to share |
| --- | --- |
| `equipment` | All options |
| `volcanite` | `toolDurability` |
| `fletching` | `table`, `regularArrowYield`, `tippedArrowLimit`, `lingeringArrowLimit` |
| `farming` | `torchflowerLight`, `torchflowerGrowsInDarkness`, `snifferCompost` |
| `enchanting` | `bookshelfGaps`, `freeAnvilRenames`, `relaxedAnvilCosts` |
| `potions` | `stackSize` |
| `travel` | `boatWaterAcceleration`, `elytraLastPointProtection` |

World generation settings apply to new chunks. Changes to loot tables can apply to unopened chests. Generated trades and placed blocks remain in the world. Since existing item stacks can retain their components, check damaged equipment and large potion stacks before lowering the corresponding limits.

Feature switches determine which quests are available. Hidden quests retain their progress and reappear when the feature becomes available again. Quest experience is configured in [a separate file](/wiki/items/quest-book/#quest-rewards).

## Settings reference

### Feature switches

Section `features` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `quartzEquipment` | `true` | `true` or `false` | Quartz tools, armor, and refinements. |
| `amethystEquipment` | `true` | `true` or `false` | Amethyst equipment, refinements, offers, and village gifts. |
| `goldRefinement` | `true` | `true` or `false` | The Gold Refinement route at the Smithing Table. |
| `diamondRefinement` | `true` | `true` or `false` | The Diamond Refinement route at the Smithing Table. |
| `volcanite` | `true` | `true` or `false` | Volcanite ore, bastion loot, material, equipment, and storage blocks. |
| `biomeCompass` | `true` | `true` or `false` | Biome Compass sales, searches, and display. |
| `explorerMaps` | `true` | `true` or `false` | Wildways explorer maps from loot and traders. |
| `quarantineGrounds` | `true` | `true` or `false` | Natural generation of Quarantine Grounds in new chunks. |
| `lightSensor` | `true` | `true` or `false` | The Light Sensor recipe, held-item display, and comparator output. |
| `fishingBait` | `true` | `true` or `false` | Bait recipes, loading, consumption, and effects. |
| `horsetail` | `true` | `true` or `false` | Horsetail as a crop and Sniffer find. |
| `compost` | `true` | `true` or `false` | New Sniffer-plant compost batches and Compost Farmland. |
| `goldRipening` | `true` | `true` or `false` | New Gold-Ripened planting stock from natural growth or pollination. |
| `runeEnchanting` | `true` | `true` or `false` | Runes, catalysts, book sources, the rune table, and Mending material repairs. Turning it off restores the vanilla table and XP-orb Mending. |
| `specialArrows` | `true` | `true` or `false` | Special arrow recipes, temple trap loads, and projectile effects. |
| `endermiteShells` | `true` | `true` or `false` | Endermite Shell drops. Nests, bricks, and Unease depend on shells. |
| `endermiteNest` | `true` | `true` or `false` | Nest crafting, placement, opening spawns, and eye conversion. You can still retrieve contents from existing nests. |
| `endermiteBricks` | `true` | `true` or `false` | Endermite Brick recipes and new placement. |
| `endProgression` | `true` | `true` or `false` | Wildways eyes, their recipes and transformations, and Wildways portal rules. Turning it off restores vanilla Eye of Ender placement. |
| `witherSkulls` | `true` | `true` or `false` | Wither skull variant generation and the mixed-skull summoning recipe. |
| `unease` | `true` | `true` or `false` | Unease brewing and effects. |
| `supremePotions` | `true` | `true` or `false` | Supreme brewing and effects. |
| `fatalPotions` | `true` | `true` or `false` | Fatal brewing and effects. |
| `workstationStorage` | `true` | `true` or `false` | Anvil and rune table input storage. With storage disabled, closing the screen returns inputs to the inventory or drops them. |

### Client HUD

Section `client` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `compassHud` | `true` | `true` or `false` | Show coordinates and facing direction while holding a standard Compass. |
| `clockHud` | `true` | `true` or `false` | Show the Overworld day while holding a Clock. |
| `lightSensorHud` | `true` | `true` or `false` | Show the local light level while holding a Light Sensor. |

### Equipment

Section `equipment` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `goldToolsAndSpear` | `true` | `true` or `false` | Apply Wildways stats to vanilla Gold tools and the Golden Spear. |
| `goldArmor` | `true` | `true` or `false` | Apply Wildways protection and durability to vanilla Gold armor. |
| `copperTools` | `true` | `true` or `false` | Apply Wildways mining speed and durability to Copper tools. |
| `quartzToolDurability` | `700` | `1`–`10000` | Base durability of Quartz tools and spears. |
| `amethystToolDurability` | `250` | `1`–`10000` | Base durability of Amethyst tools and spears. |
| `quartzHeritageMultiplier` | `1.25` | `1`–`3` | Multiply the new tier's base durability for Diamond, Volcanite, and Netherite gear with Quartz heritage. |

### Exploration

Section `exploration` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `structureMapLoot` | `true` | `true` or `false` | Enable the Wildways map sources in chests, on patrol captains, in fishing treasure, and in desert well archaeology. |
| `traderExplorationOffers` | `true` | `true` or `false` | Let new Wandering Traders offer a Biome Compass or a structure map. |
| `villageTrader` | `true` | `true` or `false` | Allow the 50% village-generation roll for a trader near the town center. |

### Fishing

Section `fishing` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `minigame` | `true` | `true` or `false` | Start the timing minigame on a bite. Turning it off allows direct catches and keeps bait effects available. |
| `waitMultiplier` | `0.75` | `0.25`–`4` | Multiply the wait and approach times before a bite. |
| `biteWindowMultiplier` | `1.5` | `0.25`–`4` | Multiply the time available to reel in after a bite. |
| `baitEffects` | `true` | `true` or `false` | Use bait charges and apply bait effects. Turning this off preserves existing charges. |

### Farming

Section `farming` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `hoeGrowthBonuses` | `true` | `true` or `false` | Apply a plot's stored hoe multiplier. Turning it off uses 1.0 for all plots. |
| `goldRipeningChance` | `0.025` | `0`–`1` | Chance to produce Gold-Ripened planting stock on ordinary farmland next to a mature Sniffer plant. |
| `compostGoldRipeningChance` | `0.04` | `0`–`1` | Same roll on Compost Farmland. Setting both chances to zero stops new stock from normal ripening. |
| `pitcherIrrigation` | `true` | `true` or `false` | Let Pitcher Crops and placed Pitcher Plants hydrate nearby farmland. |
| `torchflowerGrowsInDarkness` | `true` | `true` or `false` | Let Torchflowers grow and remain planted in darkness. |
| `torchflowerLight` | `9` | `0`–`15` | Light level of mature and potted Torchflowers. |
| `snifferCompost` | `true` | `true` or `false` | Start special composter batches with Sniffer plants. Batches already begun can finish. |

### Volcanite

Section `volcanite` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `oreGeneration` | `true` | `true` or `false` | Generate Volcanite Ore in new Basalt Deltas terrain. |
| `bastionLoot` | `true` | `true` or `false` | Add refined Volcanite as a possible result in vanilla bastion chests. |
| `toolDurability` | `1400` | `1`–`10000` | Base durability of Volcanite tools and spears. |

### Enchanting and anvils

Section `enchanting` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `shelvesPerTier` | `5` | `0`–`8` | Required bookshelves per rune tier above the first. Zero removes the shelf requirement. |
| `bookshelfGaps` | `true` | `true` or `false` | Let some non-full blocks stand between the table and shelves. |
| `catalystDiscount` | `0.5` | `0`–`1` | Fraction of XP levels saved. Round the remaining cost up and spend a charge when the catalyst reduces it. |
| `freeAnvilRenames` | `true` | `true` or `false` | Remove renaming costs and the naming surcharge from combined operations. |
| `relaxedAnvilCosts` | `true` | `true` or `false` | Use linear prior-work costs and remove the forty-level cap. |
| `trialVaultBookLoot` | `true` | `true` or `false` | Allow the extra enchanted book rolls in Trial Chamber vaults. |
| `bonusBookTrades` | `true` | `true` or `false` | Add enchanted book offers to Wandering Traders and eligible master professions. Existing offers remain. |
| `specialMobBookDrops` | `true` | `true` or `false` | Enable the added book drops from spear-wielding Zombies, reflected Ghast fireballs, and qualifying raid kills. |

### Fletching

Section `fletching` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `table` | `true` | `true` or `false` | Open the Wildways crafting menu at a Fletching Table. |
| `regularArrowYield` | `5` | `1`–`64` | Number of regular arrows from a Feather, Stick, and Flint. |
| `tippedArrowLimit` | `8` | `1`–`64` | Maximum tipped arrow output per regular or splash potion. |
| `lingeringArrowLimit` | `32` | `1`–`32` | Maximum tipped arrow output per lingering potion. |
| `turtleDamageMultiplier` | `1.5` | `0.25`–`5` | Multiplier for Turtle Arrow base damage. |
| `rangeSpeedMultiplier` | `1.5` | `0.5`–`3` | Multiplier for Range Arrow launch speed. Its base damage is adjusted to compensate. |
| `explosionPower` | `1.5` | `0`–`5` | Strength of an Explosive Arrow's blast. Zero makes it hit like an ordinary arrow. |

### Endermites

Section `endermites` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `persistent` | `true` | `true` or `false` | Remove the fixed vanilla despawn timer for ordinary Endermites. |
| `nestEyeAverageTicks` | `12000` | `0`–`1200000` | Average ticks for conversion per occupied slot in a loaded nest. Zero disables conversion. |

### End Portal

Section `endPortal` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `distinctEyes` | `true` | `true` or `false` | Require different Wildways eyes. If fewer than twelve types are available, include every available type and repeat eyes to fill the ring. Turning this off permits repeating the same Wildways eye. |
| `creakingEyeChance` | `0.05` | `0`–`1` | Chance on a qualifying Creaking hit, with at most one eye per Creaking. |

### Wither

Section `wither` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `ancientCitySkulls` | `true` | `true` or `false` | Allow Sculk-Covered Wither Skulls in new Ancient Cities. |
| `bastionSkulls` | `true` | `true` or `false` | Allow Gold-Adorned Wither Skulls in new Bastion Remnants. |
| `dive` | `true` | `true` or `false` | Enable the Wither's dive attack. |
| `enhancedSpawnExplosion` | `true` | `true` or `false` | Enable the adjusted spawn blast and allow it to break Obsidian with mob griefing. |

### Potions

Section `potions` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `stackSize` | `8` | `1`–`64` | Stack size for regular, splash, and lingering potions. |
| `uneaseSpawnChance` | `0.1` | `0`–`1` | Spawn chance per eligible block for Unease I. The effect level multiplies it up to 100%. |

### Travel

Section `travel` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `boatWaterAcceleration` | `0.05` | `0.01`–`0.2` | Acceleration while a boat is in water. Use 0.04 for vanilla acceleration. |
| `betterHorseBreeding` | `true` | `true` or `false` | Keep offspring attributes at least at the parental average. |
| `elytraLastPointProtection` | `true` | `true` or `false` | Keep the last Elytra durability point until landing and block firework boosts at the limit. |
| `elytraRocketDamage` | `5` | `0`–`100` | Extra durability spent per Elytra boost, capped to preserve the last point. |

### Experience

Section `experience` in the JSON file.

| Key | Default | Allowed values | Effect |
| --- | --- | --- | --- |
| `survivalBonuses` | `true` | `true` or `false` | Grant extra XP for ordinary survival activities and first-time milestones. |
| `doubleAdvancements` | `true` | `true` or `false` | Double the vanilla XP reward of advancements that already grant XP. |
| `doubleExperienceBottles` | `true` | `true` or `false` | Double XP from Bottles o' Enchanting. |

## Datapacks & Resource Packs

Datapacks can override recipes, loot tables, tags, and structure rules for a world. Resource packs can replace the Quest Book’s displayed text and icons.

### Create a world datapack

1. Create a folder in the world's `datapacks` directory. Put `pack.mcmeta` and a `data` directory at its root.
2. Copy the file you want to override from the built-in mod data. Use the same path below `data/` and the same namespace to override the existing ID.
3. Enable your pack at higher priority than the built-in pack. Run `/reload` to try recipe, tag, and loot edits. Restart the world and check new chunks for world generation changes.

This is the datapack metadata for the Minecraft 26.3 target used by this wiki.

```json
{
  "pack": {
    "description": "My Wildways world settings",
    "min_format": [121, 0],
    "max_format": [121, 0]
  }
}
```

#### Files you can override

The paths are relative to the pack’s `data/` directory. Files in the `minecraft` namespace override or extend vanilla data.

| Change | Path |
| --- | --- |
| Refinements, tools, and repairs | `wildways/recipe/`, `minecraft/recipe/netherite_*_smithing.json`, and `wildways/tags/item/`. |
| Quarantine Grounds biomes, spacing, and pieces | `wildways/tags/worldgen/biome/has_structure/quarantine_grounds.json`, `wildways/worldgen/structure_set/quarantine_grounds.json`, and `wildways/worldgen/template_pool/`. |
| Light Sensor recipe and map target tags | `wildways/recipe/light_sensor.json` and `wildways/tags/worldgen/structure/`. |
| Fishing bait | Bait and loading recipes in `wildways/recipe/`. In `load_*.json`, use 1–16 for the `charges` field of the `wildways:fishing_bait` result component. |
| Sniffer finds and crop drops | `minecraft/loot_table/gameplay/sniffer_digging.json` and the crop tables in `minecraft/loot_table/` and `wildways/loot_table/`. |
| Volcanite Ore and trims | `wildways/worldgen/placed_feature/ore_volcanite.json` for placement and height, `wildways/worldgen/feature/ore_volcanite.json` for what it replaces, and `wildways/trim_material/volcanite.json` for the trim. |
| Enchanted books and equipment trades | `wildways/tags/enchantment/`, `wildways/recipe/`, and loot under `minecraft/loot_table/`. New trade definitions are in `minecraft/villager_trade/` and `minecraft/trade_set/`. Wildways also converts some offers in code. |
| Mending | `minecraft/enchantment/mending.json` controls XP-orb behavior. Wildways handles the anvil's material repair separately. |
| Endermites and their recipes | `minecraft/loot_table/entities/endermite.json` and `wildways/recipe/endermite*.json`. |
| End Portal eyes | Eye recipes under `wildways/recipe/` and `wildways/recipe/brewing/`. Trail Ruins Lost Eye loot is in `minecraft/loot_table/archaeology/trail_ruins_common.json`. |
| Potions | `wildways/recipe/brewing/` for brewing inputs and outputs. A recipe can use a built-in potion or give its result a `minecraft:potion_contents` component. |
| Quest Book, quest criteria, and recipe unlocks | `wildways/recipe/quest_book.json` and `wildways/advancement/`. Quest XP uses [`wildways-quests.json`](/wiki/items/quest-book/#quest-rewards). |

#### Example without Quarantine Grounds

To disable natural Quarantine Grounds generation in one world, add the following tag override at `data/wildways/tags/worldgen/biome/has_structure/quarantine_grounds.json` in that world’s datapack. Previously generated Quarantine Grounds remain in the world.

```json
{
  "replace": true,
  "values": []
}
```

### Customize the Quest Book with a resource pack

Create a folder in `resourcepacks` and put `pack.mcmeta` next to its `assets` directory. The resource pack uses a different format from the datapack.

```json
{
  "pack": {
    "description": "My Wildways Quest Book",
    "min_format": [97, 1],
    "max_format": [97, 1]
  }
}
```

#### Text

Quest Book text is read from the resource pack’s locale files. Put English overrides in `assets/wildways/lang/en_us.json` and translations in the matching locale file, such as `de_de.json`. Only include entries that are being replaced. Chapter descriptions appear on hover, and quest descriptions appear in the detail view.

```json
{
  "wildways.guide.group.end": "The Way to the End",
  "wildways.guide.group.end.description": "Find the eyes that open the portal.",
  "wildways.guide.quest.eye_of_darkness": "An Echo in the Dark",
  "wildways.guide.quest.eye_of_darkness.description": "Use Echo Shards to craft the Eye of Darkness."
}
```

#### Icons

Quest Book icon overrides are defined in `assets/wildways/quest_guide/icons.json` and accept either an item ID or a texture. The example texture is stored at `assets/wildways/textures/gui/quest_guide/darkness.png` and is rendered at 16 × 16 pixels before zooming. The `root` key replaces the overview’s center icon.

```json
{
  "group.end": { "item": "minecraft:ender_eye" },
  "quest.eye_of_darkness": { "texture": "wildways:textures/gui/quest_guide/darkness.png" }
}
```

## Companion mod settings

**Animal Weights** controls its own animal tracking and habitat rules. Wildways uses those rules for the **Happy Animals** quest. [Animal Weights documentation](https://github.com/Leclowndu93150/Animal-Weights#excluding-mobs)

**Modern Minecarts** exposes rail speeds, some crafting yields, and switches such as furnace minecart chunk loading in its own configuration. Check release availability before adding it to a Wildways instance. [Modern Minecarts configuration](https://modrinth.com/mod/modern-minecarts#customizability) · [Modpack compatibility](/wiki/features/modpack/#modern-minecarts)

## Related Topics

- [Modpack](/wiki/features/modpack/)
- [WildWays Quest Book](/wiki/items/quest-book/)
