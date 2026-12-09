import { existsSync, readdirSync, readFileSync } from 'node:fs';

const wildwaysAliases = new Map([
	['volcanite', 'volcanite_ingot'],
	['map_to_a_registered_spawner_dungeon_within_1_024_blocks', 'dungeon_map'],
]);

const vanillaAliases = new Map([
	['arrow_of_poison', 'arrow'],
	['bottle_o_enchanting', 'experience_bottle'],
	['enchanted_iron_axe', 'iron_axe'],
	['enchanted_iron_pickaxe', 'iron_pickaxe'],
	['enchanted_iron_sword', 'iron_sword'],
	['random_iron_armor_piece', 'iron_helmet'],
]);

const enchantments = new Set([
	'Aqua Affinity or Respiration', 'Bane of Arthropods', 'Channeling, Impaling, Loyalty, or Riptide',
	'Density or Breach', 'Efficiency', 'Fire Aspect', 'Fire Protection', 'Flame', 'Fortune',
	'Frost Walker', 'Knockback, Punch, Smite, Looting, or Multishot', 'Mending', 'Multishot',
	'Piercing', 'Power', 'Protection', 'Quick Charge', 'Random applicable enchantment',
	'Random loot enchantment', 'Riptide, Loyalty, Channeling, Impaling, or Mending',
	'Sharpness', 'Sharpness, Bane of Arthropods, Efficiency, Fortune, Silk Touch, or Feather Falling',
	'Silk Touch', 'Smite', 'Soul Speed', 'Swift Sneak', 'Wind Burst I',
]);

export function createLootIconLookup(root) {
	const infoboxDirectory = new URL('src/assets/infoboxes/', root);
	const modIcons = pngNames(infoboxDirectory);
	const vanillaIcons = pngNames(new URL('public/loot-icons/vanilla/', root));
	const embeddedIcons = new Map();

	return function iconFor(name, column) {
		const isBook = column === 'Book' || enchantments.has(name) || /\bbook\b/i.test(name);
		const id = isBook ? 'enchanted_book' : name.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '_');
		const modId = wildwaysAliases.get(id) ?? id;

		if (modIcons.has(modId)) {
			if (!embeddedIcons.has(modId)) {
				const image = readFileSync(new URL(modId + '.png', infoboxDirectory));
				embeddedIcons.set(modId, 'data:image/png;base64,' + image.toString('base64'));
			}
			return embeddedIcons.get(modId);
		}

		const vanillaId = vanillaAliases.get(id) ?? (/\bmap\b/i.test(name) ? 'filled_map' : id);
		if (vanillaIcons.has(vanillaId)) return '/loot-icons/vanilla/' + vanillaId + '.png';
	};
}

function pngNames(directory) {
	return new Set(existsSync(directory)
		? readdirSync(directory).filter((name) => name.endsWith('.png')).map((name) => name.slice(0, -4))
		: []);
}
