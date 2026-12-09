import { createLootIconLookup } from './wiki-loot-icons.mjs';

/**
 * Wrap reference tables for scrolling and format statistical loot tables at build time.
 */
export default function wikiLootTables() {
	return {
		name: 'wildways-loot-tables',
		hooks: {
			'astro:config:setup': ({ config }) => {
				const processor = config.markdown.processor;
				if (processor?.name === 'satteri') {
					processor.options.hastPlugins.push(lootTableMarkup(createLootIconLookup(config.root)));
				}
			},
		},
	};
}

const element = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const isTag = (node, tag) => node.type === 'element' && node.tagName === tag;
const groupHeader = (label, span) => element('th', { scope: 'colgroup', colSpan: span }, [text(label)]);

function lootTableMarkup(iconFor) {
	return {
		name: 'wildways-wiki-table-markup',
		element: [
			{
				filter: ['h2', 'h3', 'h4', 'h5', 'h6'],
				visit(heading, context) {
					context.data.wildwaysLootHeading = context.textContent(heading).trim();
				},
			},
			{
				filter: ['table'],
				visit: (table, context) => formatTable(table, context, iconFor),
			},
		],
	};
}

function tableScrollArea(table, className, label) {
	return element('div', {
		className: ['wiki-table-scroll', ...className.split(' ')],
		tabIndex: 0,
		role: 'region',
		ariaLabel: label,
	}, [table]);
}

function formatTable(table, context, iconFor) {
	const head = table.children.find((node) => isTag(node, 'thead'));
	const body = table.children.find((node) => isTag(node, 'tbody'));
	const headerRow = head?.children.find((node) => isTag(node, 'tr'));
	if (!headerRow || !body) return;

	const headers = headerRow.children.filter((node) => isTag(node, 'th'));
	const labels = headers.map((header) => context.textContent(header).trim());
	const heading = context.data.wildwaysLootHeading;
	const recipe = formatRecipeTable(body, labels);
	if (recipe) {
		const label = heading ? 'Recipe table for ' + heading : 'Crafting recipes';
		return tableScrollArea(recipe, 'wiki-reference-scroll wiki-recipe-scroll', label);
	}

	const roll = labels.indexOf('Stack size');
	const chance = labels.findIndex((label) => label.startsWith('Chance per '));
	const isLoot = roll >= 1 && chance > roll + 1 && labels[roll + 1].startsWith('Weight')
		&& labels.slice(chance + 1).some((label) => label.startsWith('Avg. '));
	if (!isLoot) {
		const { className = [], ...properties } = table.properties;
		const styledTable = element('table', { ...properties, className: [...className, 'wiki-reference-table'] }, table.children);
		const label = heading ? 'Table for ' + heading : labels.join(', ');
		return tableScrollArea(styledTable, 'wiki-reference-scroll', label);
	}

	const rowLabel = labels.findIndex((label) => label === 'Item' || label === 'Book');
	const rows = body.children.filter((node) => isTag(node, 'tr'));
	const styledRows = rows.map((row) => {
		const cells = row.children.filter((node) => isTag(node, 'td'));
		return element('tr', row.properties, cells.map((cell, index) => {
			if (index === Math.max(rowLabel, 0)) {
				const icon = rowLabel >= 0 ? iconFor(context.textContent(cell).trim(), labels[rowLabel]) : undefined;
				const children = icon
					? [element('span', { className: ['loot-item-label'] }, [
						element('img', { src: icon, alt: '', width: 20, height: 20, loading: 'lazy', decoding: 'async' }),
						element('span', {}, cell.children),
					])]
					: cell.children;
				return element('th', { ...cell.properties, scope: 'row' }, children);
			}
			const className = index === chance ? ['loot-chance', 'loot-number'] : index >= roll ? ['loot-number'] : undefined;
			return element('td', { ...cell.properties, ...(className ? { className } : {}) }, cell.children);
		}));
	});

	const rollColumns = chance - roll;
	const statColumns = headers.length - chance;
	const groupedHeader = element('thead', {}, [
		element('tr', {}, [
			...headers.slice(0, roll).map((header) => element('th', { scope: 'col', rowSpan: 2 }, header.children)),
			groupHeader('Stack size and weight', rollColumns),
			groupHeader('Loot statistics', statColumns),
		]),
		element('tr', {}, headers.slice(roll).map((header, index) => {
			const label = labels[roll + index].replace(/^Weight: /, '');
			return element('th', { scope: 'col' }, [text(label)]);
		})),
	]);
	const styledTable = element('table', { className: ['wiki-loot-table'] }, [
		element('colgroup', { span: roll }),
		element('colgroup', { span: rollColumns }),
		element('colgroup', { span: statColumns }),
		groupedHeader,
		element('tbody', body.properties, styledRows),
	]);

	const summary = element('summary', {}, [
		text('Loot table'),
		element('span', { className: ['wiki-loot-count'] }, [text(`${rows.length} ${rows.length === 1 ? 'entry' : 'entries'}`)]),
	]);
	const label = heading ? 'Loot table for ' + heading : 'Loot table';
	return element('details', { className: ['wiki-loot'] }, [
		summary,
		tableScrollArea(styledTable, 'wiki-loot-scroll', label),
	]);
}

function formatRecipeTable(body, labels) {
	const imageColumn = labels.findIndex((label) => label === 'Crafting recipe' || label === 'Cutting recipe');
	const resultColumn = labels.indexOf('Result');
	const ingredientColumn = labels.findIndex((label) => label === 'Ingredients' || label === 'Ingredient');
	const isBookRecipe = labels.length === 6 && labels[1] === 'Center book';
	if (imageColumn < 0 || resultColumn < 0 || (!isBookRecipe && (labels.length !== 3 || ingredientColumn < 0))) return;

	const rows = body.children.filter((node) => isTag(node, 'tr'));
	const ingredients = isBookRecipe ? 'Ingredients' : labels[ingredientColumn];
	return element('table', { className: ['wiki-reference-table', 'wiki-recipe-table'] }, [
		element('thead', {}, [element('tr', {}, [
			element('th', { scope: 'col' }, [text(ingredients)]),
			element('th', { scope: 'col' }, [text(labels[imageColumn])]),
		])]),
		element('tbody', {}, rows.map((row) => {
			const cells = row.children.filter((node) => isTag(node, 'td'));
			const items = isBookRecipe
				? element('dl', { className: ['recipe-ingredients'] }, cells.slice(1, imageColumn).map((cell, index) =>
					element('div', {}, [element('dt', {}, [text(labels[index + 1])]), element('dd', {}, cell.children)])))
				: recipeIngredients(cells[ingredientColumn].children);
			return element('tr', {}, [
				element('td', {}, [items]),
				element('td', {}, [element('figure', {}, [
					...cells[imageColumn].children,
					element('figcaption', {}, cells[resultColumn].children),
				])]),
			]);
		})),
	]);
}

function recipeIngredients(children) {
	const items = [[]];
	for (const node of children) {
		if (node.type !== 'text') {
			items.at(-1).push(node);
			continue;
		}
		const [first, ...rest] = node.value.split(/,\s+(?=\d+\s*×)/);
		if (first) items.at(-1).push(text(first));
		for (const item of rest) items.push([text(item)]);
	}
	return element('ul', { className: ['recipe-ingredients'], role: 'list' },
		items.map((children) => element('li', {}, children)));
}
