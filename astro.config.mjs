// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	integrations: [
		starlight({
			title: 'Wildways',
			description: 'A slower, warmer way through Minecraft.',
			customCss: ['./src/styles/custom.css'],
			pagination: false,
			components: {
				SiteTitle: './src/components/WikiSiteTitle.astro',
				Search: './src/components/SearchWithoutShortcut.astro',
				PageFrame: './src/components/WikiPageFrame.astro',
				TwoColumnContent: './src/components/WikiTwoColumnContent.astro',
				PageSidebar: './src/components/WikiPageSidebar.astro',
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
				{ label: 'Overview', items: [{ label: 'Welcome to Wildways', slug: 'wiki' }, { label: 'Getting started', slug: 'wiki/getting-started' }, { label: 'Changelog', slug: 'wiki/changelog' }] },
				{
					label: 'The world of Wildways',
					items: [
						{ label: 'Items', slug: 'wiki/items' },
						{ label: 'Blocks', slug: 'wiki/blocks' },
						{ label: 'Mechanics', slug: 'wiki/mechanics' },
					],
				},
			],
		}),
	],
});
