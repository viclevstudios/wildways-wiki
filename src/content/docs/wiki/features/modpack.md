---
title: Modpack
description: Installing and configuring Wildways in a Fabric modpack or on a server.
sidebar:
  order: 12
---

Wildways can be added to a Fabric modpack. Features can be configured individually for the instance or dedicated server.

## Installation

1. Create or select a Fabric instance that matches your Wildways release. The current development version targets Minecraft 26.3, Fabric Loader 0.19.5 or later, and Java 25 or later.
2. Install the matching Fabric API and place the Wildways JAR in the instance's mods folder.
3. For multiplayer, install Wildways and Fabric API on the dedicated server and in the players' instances.

## Configuring an instance

Wildways creates `config/wildways.json` on first launch. It can be edited directly or through **Mods → WildWays → Configure** if Mod Menu is installed. Options include feature toggles for rune enchanting and special arrows, as well as adjustable values such as potion stack size. Restart Minecraft or the dedicated server to apply changes.

For multiplayer, gameplay settings are configured on the server. Settings read independently by both the client and server should match. [Configuration](/wiki/features/configuration/) lists the relevant keys and defaults.

When other mods or datapacks modify recipes, trades, loot, or world generation, test their combined behavior in a fresh world before applying the changes to an existing save. World generation changes only apply to new chunks. [Datapacks & Resource Packs](/wiki/features/configuration/#datapacks--resource-packs) documents world-specific overrides and Quest Book customization.

## Companion mods

### Animal Weights

Animal Weights **1.2.2 for Fabric** has a Minecraft 26.3 build. Add it to the instance's `mods` folder. For multiplayer, install it on both the server and each player's client. Wildways detects a compatible installation and adds four tasks to **The Secrets of Cooking** in the Quest Book. [Animal Weights 1.2.2 for Minecraft 26.3](https://modrinth.com/mod/animal-weight/version/gVMKXZKE) · [Livestock guide](/wiki/features/food/#animal-weights)

### Modern Minecarts

Modern Minecarts adds train coupling, Copper Rails, and new rail controls. Its published Fabric versions currently go up to **Minecraft 26.2**. A Wildways instance uses **Minecraft 26.3**, so wait for a matching Fabric build before adding it to that instance. [Modern Minecarts release list](https://modrinth.com/mod/modern-minecarts/versions) · [Rail guide](/wiki/features/transport-and-exploration/#modern-minecarts)

## Related Topics

- [Getting started](/wiki/getting-started/)
- [Configuration](/wiki/features/configuration/)
- [Datapacks & Resource Packs](/wiki/features/configuration/#datapacks--resource-packs)
- [Changelog](/wiki/changelog/)
