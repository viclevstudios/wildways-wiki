// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	integrations: [
		starlight({
			title: 'Wildways',
			description: 'A slower, warmer way through Minecraft.',
			customCss: ['./src/styles/custom.css'],
			social: [
				{
					icon: 'github',
					label: 'Wildways on GitHub',
					href: 'https://github.com/viclevstudios/wildways-wiki',
				},
			],
			sidebar: [
				{ label: 'Begin here', items: [{ label: 'Welcome to Wildways', slug: 'wiki' }, { label: 'Getting started', slug: 'wiki/getting-started' }] },
				{
					label: 'The world of Wildways',
					items: [
						{ label: 'Items', slug: 'wiki/items' },
						{ label: 'Blocks', slug: 'wiki/blocks' },
						{ label: 'Mechanics', slug: 'wiki/mechanics' },
					],
				},
				{ label: 'Keeping track', items: [{ label: 'Changelog', slug: 'wiki/changelog' }, { label: 'Writing for the wiki', slug: 'wiki/writing-for-the-wiki' }] },
			],
		}),
	],
});
