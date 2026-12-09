/**
 * Format statistical loot tables at build time while keeping their data in Markdown.
 * The column signature keeps crafting recipes and other reference tables out.
 */
export default function wikiLootTables() {
	return {
		name: 'wildways-loot-tables',
		hooks: {
			'astro:config:setup': ({ config }) => {
				const processor = config.markdown.processor;
				if (processor?.name === 'satteri') {
					processor.options.hastPlugins.push(lootTableMarkup);
				}
			},
		},
	};
}

const element = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const isTag = (node, tag) => node.type === 'element' && node.tagName === tag;
const groupHeader = (label, span) => element('th', { scope: 'colgroup', colSpan: span }, [text(label)]);

const lootTableMarkup = {
	name: 'wildways-loot-table-markup',
	element: [
		{
			filter: ['h2', 'h3', 'h4', 'h5', 'h6'],
			visit(heading, context) {
				context.data.wildwaysLootHeading = context.textContent(heading).trim();
			},
		},
		{
			filter: ['table'],
			visit: formatLootTable,
		},
	],
};

function formatLootTable(table, context) {
	const head = table.children.find((node) => isTag(node, 'thead'));
	const body = table.children.find((node) => isTag(node, 'tbody'));
	const headerRow = head?.children.find((node) => isTag(node, 'tr'));
	if (!headerRow || !body) return;

	const headers = headerRow.children.filter((node) => isTag(node, 'th'));
	const labels = headers.map((header) => context.textContent(header).trim());
	const roll = labels.indexOf('Stack size');
	const chance = labels.findIndex((label) => label.startsWith('Chance per '));
	if (roll < 1 || chance <= roll + 1 || !labels[roll + 1].startsWith('Weight') ||
		!labels.slice(chance + 1).some((label) => label.startsWith('Avg. '))) return;

	const rowLabel = labels.findIndex((label) => label === 'Item' || label === 'Book');
	const rows = body.children.filter((node) => isTag(node, 'tr'));
	const styledRows = rows.map((row) => {
		const cells = row.children.filter((node) => isTag(node, 'td'));
		return element('tr', row.properties, cells.map((cell, index) => {
			if (index === Math.max(rowLabel, 0)) {
				return element('th', { ...cell.properties, scope: 'row' }, cell.children);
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
	const heading = context.data.wildwaysLootHeading;
	const label = heading ? 'Loot table for ' + heading : 'Loot table';
	return element('details', { className: ['wiki-loot'] }, [
		summary,
		element('div', { className: ['wiki-loot-scroll'], tabIndex: 0, role: 'region', ariaLabel: label }, [styledTable]),
	]);
}
