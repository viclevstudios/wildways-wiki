import type { ImageMetadata } from 'astro';
import quarantineGroundsScreenshot from '../assets/landing-gallery/2026-12-09_06.13.56.png';

type RowValue = string | { label: string; href: string } | { summary: string; items: string[] };
type Row = [label: string, value: RowValue];
type Variant = { name: string; images: string[]; rows: Row[] };
export type Infobox = {
	title: string;
	variants: Variant[];
	picture?: { src: ImageMetadata; alt: string };
};

type BlockProperties = {
	stackSize?: number | null;
	renewable?: boolean;
	tool: string;
	blastResistance: number;
	hardness: number;
	lightLevel?: number;
	transparent?: boolean | string;
	flammable?: boolean;
	catchesFireFromLava?: boolean;
};

const yesNo = (value: boolean) => value ? 'Yes' : 'No';
const stackable = (size: number | null) => size === null ? 'No item form' : size > 1 ? 'Yes (' + size + ')' : 'No';

function block(name: string, icon: string, {
	stackSize = 64, renewable = true, tool, blastResistance, hardness,
	lightLevel = 0, transparent = false, flammable = false, catchesFireFromLava = false,
}: BlockProperties): Variant {
	return {
		name,
		images: [icon],
		rows: [
			['Renewable', yesNo(renewable)],
			['Stackable', stackable(stackSize)],
			['Tool', tool],
			['Blast resistance', String(blastResistance)],
			['Hardness', String(hardness)],
			['Luminous', lightLevel ? 'Yes (' + lightLevel + ')' : 'No'],
			['Transparent', typeof transparent === 'string' ? transparent : yesNo(transparent)],
			['Flammable', yesNo(flammable)],
			['Catches fire from lava', yesNo(catchesFireFromLava)],
		],
	};
}

function item(name: string, icon: string, renewable: boolean, stackSize = 64, extra: Row[] = [], rarity = 'Common'): Variant {
	return {
		name,
		images: [icon],
		rows: [['Rarity', rarity], ['Renewable', yesNo(renewable)], ['Stackable', stackable(stackSize)], ...extra],
	};
}

const armorSlots = ['Helmet', 'Chestplate', 'Leggings', 'Boots'];

function armor(name: string, texture: string, protection: number[], durability: number[], toughness: string,
	enchantability: number, repair: string, renewable = true): Variant {
	return {
		name,
		images: armorSlots.map(slot => texture + '_' + slot.toLowerCase()),
		rows: [
			['Armor', protection.reduce((total, points) => total + points, 0) + ' per set'],
			['Armor toughness', toughness],
			['Durability', armorSlots.map((slot, index) => slot + ' ' + durability[index]).join('\n')],
			['Enchantability', String(enchantability)],
			['Knockback resistance', '0'],
			['Repair material', repair],
			['Renewable', yesNo(renewable)],
			['Stackable', 'No'],
		],
	};
}

const stoneBrick = { tool: 'Pickaxe', blastResistance: 6, hardness: 1.5 };
const volcaniteBlock = { renewable: false, tool: 'Iron-tier pickaxe or better', blastResistance: 6, hardness: 5 };
const skullBlock = { renewable: false, tool: 'None', blastResistance: 1, hardness: 1, transparent: true };
const quartzAndAmethystProtection = [2, 6, 5, 2];
const amethystDurability = [209, 304, 285, 247];
const enchantedBook = item('Enchanted Book', 'enchanted_book', true, 1, [], 'Rare');

const infoboxes: Record<string, Infobox> = {
	'wiki/items/biome-compass': {
		title: 'Biome Compass',
		variants: [item('Biome Compass', 'biome_compass', true)],
	},
	'wiki/items/compost': {
		title: 'Compost',
		variants: [
			block('Compost', 'compost', { tool: 'Shovel', blastResistance: .5, hardness: .5 }),
			block('Compost Farmland', 'compost_farmland', { tool: 'Shovel', blastResistance: .6, hardness: .6, transparent: true, stackSize: null }),
		],
	},
	'wiki/items/horsetail': {
		title: 'Horsetail',
		variants: [block('Horsetail', 'horsetail', { tool: 'None', blastResistance: 0, hardness: 0, transparent: true })],
	},
	'wiki/items/enchanted-books': { title: 'Enchanted Book', variants: [enchantedBook] },
	'wiki/items/enchanting-catalyst': {
		title: 'Enchanting Catalyst',
		variants: [item('Enchanting Catalyst', 'catalyst', true, 64, [['Uses', '4']])],
	},
	'wiki/items/endermite-bricks': {
		title: 'Endermite Bricks',
		variants: [
			block('Bricks', 'endermite_bricks', stoneBrick),
			block('Slab', 'endermite_brick_slab', { ...stoneBrick, hardness: 2, transparent: 'Yes (single slab)' }),
			block('Stairs', 'endermite_brick_stairs', { ...stoneBrick, transparent: true }),
			block('Wall', 'endermite_brick_wall', { ...stoneBrick, transparent: true }),
		],
	},
	'wiki/items/endermite-nest': {
		title: 'Endermite Nest',
		variants: [block('Endermite Nest', 'endermite_box', {
			tool: 'Pickaxe', blastResistance: 2, hardness: 2, transparent: true, stackSize: 1,
		})],
	},
	'wiki/items/endermite-shell': {
		title: 'Endermite Shell',
		variants: [item('Endermite Shell', 'endermite_shell', true)],
	},
	'wiki/items/explorer-maps': {
		title: 'Explorer Maps',
		variants: [
			item('Buried Dungeon Map', 'dungeon_map', true),
			item('Trail Ruins Map', 'trail_ruins_map', true),
			item('Igloo Map', 'igloo_map', true),
			item('Pillager Outpost Map', 'pillager_outpost_map', true),
		],
	},
	'wiki/items/fishing-bait': {
		title: 'Fishing Bait',
		variants: [
			item('Beetroot Dough', 'beetroot_dough', true, 64, [['Charges per bait', '16']]),
			item('Candied Bait', 'candied_bait', true, 64, [['Charges per bait', '16']]),
			item('Amethyst Blinker', 'amethyst_blinker', true, 64, [['Charges per bait', '16']]),
		],
	},
	'wiki/items/light-sensor': {
		title: 'Light Sensor',
		variants: [block('Light Sensor', 'light_sensor', {
			tool: 'Pickaxe', blastResistance: .2, hardness: .2, catchesFireFromLava: true,
		})],
	},
	'wiki/items/quest-book': {
		title: 'WildWays Quest Book',
		variants: [item('WildWays Quest Book', 'quest_book', true, 1)],
	},
	'wiki/items/refinement-templates': {
		title: 'Refinement Templates',
		variants: [
			item('Quartz Refinement', 'quartz_refinement', true, 64, [['Base equipment', 'Iron']]),
			item('Amethyst Refinement', 'amethyst_refinement', true, 64, [['Base equipment', 'Iron']]),
			item('Gold Refinement', 'gold_refinement', true, 64, [['Base equipment', 'Iron']]),
			item('Diamond Refinement', 'diamond_refinement', false, 64, [['Base equipment', 'Quartz, Amethyst, or Gold']]),
			item('Volcanite Refinement', 'volcanite_refinement', false, 64, [['Base equipment', 'Quartz, Amethyst, or Gold']]),
		],
	},
	'wiki/items/runes': {
		title: 'Runes',
		variants: [
			item('Copper Rune', 'copper_rune', true, 64, [['Rune tier', 'I']]),
			item('Iron Rune', 'iron_rune', true, 64, [['Rune tier', 'II']]),
			item('Golden Rune', 'gold_rune', true, 64, [['Rune tier', 'III']]),
			item('Diamond Rune', 'diamond_rune', false, 64, [['Rune tier', 'IV']]),
			item('Volcanite Rune', 'volcanite_rune', false, 64, [['Rune tier', 'V']]),
		],
	},
	'wiki/items/special-arrows': {
		title: 'Special Arrows',
		variants: [
			item('Turtle Arrow', 'turtle_arrow', true),
			item('Range Arrow', 'range_arrow', true),
			item('Explosive Arrow', 'explosive_arrow', true),
		],
	},
	'wiki/items/volcanite': {
		title: 'Volcanite',
		variants: [
			item('Volcanite', 'volcanite_ingot', false),
			item('Raw Volcanite', 'raw_volcanite', false),
			block('Block of Volcanite', 'volcanite_block', volcaniteBlock),
			block('Block of Raw Volcanite', 'raw_volcanite_block', volcaniteBlock),
		],
	},
	'wiki/worldgen/quarantine-grounds': {
		title: 'Quarantine Grounds',
		picture: {
			src: quarantineGroundsScreenshot,
			alt: 'Aerial view of Quarantine Grounds paths, stone ruins, and farm plots in a swamp.',
		},
		variants: [{
			name: 'Quarantine Grounds',
			images: [],
			rows: [
				['Dimension', 'Overworld'],
				['Biomes', {
					summary: '17 default biomes',
					items: [
						'Forest', 'Flower Forest', 'Birch Forest', 'Old Growth Birch Forest', 'Dark Forest',
						'Taiga', 'Old Growth Pine Taiga', 'Old Growth Spruce Taiga', 'Snowy Taiga',
						'Jungle', 'Sparse Jungle', 'Bamboo Jungle', 'Swamp',
						'Plains', 'Sunflower Plains', 'Snowy Plains', 'Savanna',
					],
				}],
				['Mobs', { label: 'Endermite (central anchor)', href: '/wiki/mobs/endermite/' }],
				['Generates in existing chunks', 'No'],
				['Default grid spacing', '46 chunks'],
				['Structure pieces', {
					summary: 'View pieces',
					items: ['Central anchor', 'Paths', 'Graves', 'Farms', 'Ruins', 'Hospitals', 'Optional bunker with an Endermite Nest'],
				}],
				['Generated loot', { label: 'Chests and secret nest', href: '#generated-loot' }],
			],
		}],
	},
	'wiki/worldgen/volcanite-ore': {
		title: 'Volcanite Ore',
		variants: [block('Volcanite Ore', 'volcanite_ore', { ...volcaniteBlock, hardness: 3, blastResistance: 3 })],
	},
	'wiki/features/wither': {
		title: 'Wither Skull Variants',
		variants: [
			block('Sculk-Covered Wither Skull', 'sculk_covered_wither_skull', skullBlock),
			block('Gold-Adorned Wither Skull', 'gold_adorned_wither_skull', skullBlock),
		],
	},
	'wiki/features/eyes-of-ender': {
		title: 'WildWays Eyes',
		variants: [
			item('Eye of Ice', 'eye_of_ice', false),
			item('Eye of the Brute', 'eye_of_the_brute', false),
			item('Eye of Storm', 'eye_of_storm', true),
			item('Eye of Water', 'eye_of_water', true),
			item('Lost Eye', 'lost_eye', false),
			item('Eye of the Illagers', 'eye_of_illagers', true),
			item('Eye of the Tiger', 'eye_of_the_tiger', false),
			item('Eye of Darkness', 'eye_of_darkness', false),
			item('Eye of the Creaking', 'eye_of_the_creaking', true),
			item('Eye of Brewing', 'eye_of_brewing', true),
			item('Eye of Enchanting', 'enchanted_eye', true),
			item('Eye of the Endermite', 'eye_of_endermites', true),
			item('Eye of Sulfur', 'eye_of_sulfur', true),
			item('Eye of Volcanite', 'eye_of_volcanite', false),
			item('Attuned Eye of Volcanite', 'attuned_eye_of_volcanite', false),
			item('Awkward Eye', 'awkward_eye', true),
			item('Thick Eye', 'thick_eye', true),
		],
	},
	'wiki/features/equipment': {
		title: 'Armor Sets',
		variants: [
			armor('Quartz Armor', 'quartz', quartzAndAmethystProtection, [275, 400, 375, 325], '0', 10, 'Nether Quartz'),
			armor('Amethyst Armor', 'amethyst', quartzAndAmethystProtection, amethystDurability, '0', 14, 'Amethyst Shard'),
			armor('Gold Armor', 'golden', [2, 8, 6, 2], amethystDurability, '0', 25, 'Gold Ingot'),
			armor('Volcanite Armor', 'volcanite', [2, 8, 6, 3], [308, 448, 420, 364], '2–4 per set, depending on heritage', 12, 'Volcanite', false),
		],
	},
};

export function getWikiInfobox(id: string): Infobox | undefined {
	return infoboxes[id];
}
