// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	redirects: {
		'/wiki/blocks': '/wiki/items/',
		'/wiki/mechanics': '/wiki/features/',
		'/wiki/features/equipment-stats': '/wiki/features/equipment/#equipment-stats',
		'/wiki/features/spears': '/wiki/features/equipment/#spears',
		'/wiki/features/fishing': '/wiki/features/food/#fishing',
		'/wiki/features/farming': '/wiki/features/food/#farming',
		'/wiki/features/datapacks-and-resource-packs': '/wiki/features/configuration/#datapacks--resource-packs',
	},
	integrations: [
		starlight({
			title: 'Wildways',
			description: 'A slower, more relaxed way through Minecraft.',
			customCss: ['./src/styles/custom.css'],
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
				{ label: 'Overview', items: [{ label: 'Welcome to Wildways', slug: 'wiki' }, { label: 'Getting started', slug: 'wiki/getting-started' }, { label: 'Installation guide', slug: 'wiki/installation' }, { label: 'Changelog', slug: 'wiki/changelog' }] },
				{ label: 'Features', collapsed: true, items: [{ autogenerate: { directory: 'wiki/features' } }] },
				{ label: 'Items', collapsed: true, items: [{ autogenerate: { directory: 'wiki/items' } }] },
				{ label: 'Mobs', collapsed: true, items: [{ autogenerate: { directory: 'wiki/mobs' } }] },
				{ label: 'Worldgen', collapsed: true, items: [{ autogenerate: { directory: 'wiki/worldgen' } }] },
			],
		}),
	],
});
