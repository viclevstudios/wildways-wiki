// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import wikiLootTables from './src/lib/wiki-loot-tables.mjs';

export default defineConfig({
	redirects: {
		'/wiki/features/configuration': '/wiki/configuration/',
		'/wiki/getting-started': '/wiki/',
		'/wiki/worldgen/structure-loot': '/wiki/worldgen/',
		'/wiki/items/recipe-discovery': '/wiki/items/',
		'/wiki/items/enchanted-book-recipes': '/wiki/items/enchanted-books/#crafting-recipes',
		'/wiki/items/survival-quests': '/wiki/items/quest-book/#tails-of-a-parasite',
		'/wiki/items/exploration-and-end-quests': '/wiki/items/quest-book/#beyond-the-trail',
		'/wiki/items/equipment-and-enchanting-quests': '/wiki/items/quest-book/#the-key-to-powerful-elements',
		'/wiki/items/brewing-and-boss-quests': '/wiki/items/quest-book/#the-alchemists-shelf',
		'/wiki/mobs/creaking': '/wiki/features/eyes-of-ender/#finding-the-eyes',
		'/wiki/mobs/creeper': '/wiki/features/potions/#unease',
		'/wiki/mobs/evoker': '/wiki/features/eyes-of-ender/#finding-the-eyes',
		'/wiki/mobs/piglin-brute': '/wiki/worldgen/bastion-remnants/#loot-and-mobs',
		'/wiki/mobs/pillager': '/wiki/items/explorer-maps/#pillager-outpost-maps',
		'/wiki/blocks': '/wiki/items/',
		'/wiki/mechanics': '/wiki/features/',
		'/wiki/features/equipment-stats': '/wiki/features/equipment/#equipment-stats',
		'/wiki/features/spears': '/wiki/features/equipment/#spears',
		'/wiki/features/fishing': '/wiki/features/food/#fishing',
		'/wiki/features/farming': '/wiki/features/food/#farming',
		'/wiki/features/datapacks-and-resource-packs': '/wiki/configuration/#datapacks--resource-packs',
	},
	integrations: [
		wikiLootTables(),
		starlight({
			title: 'Wildways',
			favicon: '/wildways-launcher-icon.png',
			description: 'A slower, more relaxed way through Minecraft.',
			customCss: ['./src/styles/custom.css', './src/styles/wiki-tables.css', './src/styles/wiki-loot.css'],
			pagination: false,
			tableOfContents: false,
			components: {
				SiteTitle: './src/components/WikiSiteTitle.astro',
				Search: './src/components/SearchWithoutShortcut.astro',
				PageFrame: './src/components/WikiPageFrame.astro',
				TwoColumnContent: './src/components/WikiTwoColumnContent.astro',
				MarkdownContent: './src/components/WikiMarkdownContent.astro',
				Footer: './src/components/EmptyWikiFooter.astro',
			},
			social: [
				{
					icon: 'github',
					label: 'Wildways on GitHub',
					href: 'https://github.com/viclevstudios/wildways-wiki',
				},
			],
			sidebar: [
				{ label: 'Overview', items: [{ label: 'Welcome to Wildways', slug: 'wiki' }, { label: 'Installation guide', slug: 'wiki/installation' }, { label: 'Configuration', slug: 'wiki/configuration' }, { label: 'Changelog', slug: 'wiki/changelog' }] },
				{ label: 'Features', collapsed: true, items: [{ autogenerate: { directory: 'wiki/features' } }] },
				{ label: 'Items', collapsed: true, items: [{ autogenerate: { directory: 'wiki/items' } }] },
				{ label: 'Mobs', collapsed: true, items: [{ autogenerate: { directory: 'wiki/mobs' } }] },
				{ label: 'Worldgen', collapsed: true, items: [{ autogenerate: { directory: 'wiki/worldgen' } }] },
			],
		}),
	],
});
