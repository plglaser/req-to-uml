import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';

const yaml = async (path) => parse(await readFile(path, 'utf8'));

async function definitions(root, directory) {
  const entries = await readdir(join(root, directory), { withFileTypes: true });
  const groups = await Promise.all(entries.map(async (entry) => {
    const source = directory + '/' + entry.name;
    if (entry.isDirectory()) return definitions(root, source);
    if (!entry.name.endsWith('.yaml')) return [];
    return [{ scope: 'core', ...(await yaml(join(root, source))), source }];
  }));
  return groups.flat();
}

export async function loadCatalogue(root, dataDirectory, cases) {
  const { families, targets, properties } = await yaml(join(root, 'taxonomy.yaml'));
  const operations = {};
  const targetOrder = Object.keys(targets);
  const sources = (await Promise.all(['core', 'extended'].map((scope) => definitions(root, scope)))).flat();
  for (const id of Object.keys(families)) {
    const members = sources.filter((op) => op.family === id);
    members.sort((a, b) =>
      targetOrder.indexOf(a.target) - targetOrder.indexOf(b.target) || a.id.localeCompare(b.id),
    );
    for (const op of members) {
      if (operations[op.id]) throw new Error('Duplicate operation ' + op.id);
      operations[op.id] = { scope: 'core', ...op };
    }
  }
  for (const [target, rows] of Object.entries(properties)) {
    let order = 0;
    for (const [property, ids] of Object.entries(rows)) {
      for (const id of ids) {
        const op = operations[id];
        if (op?.target !== target || op.property || families[op.family].kind !== 'atomic') {
          throw new Error('Invalid property assignment for ' + id);
        }
        Object.assign(op, { property, order: order++ });
      }
    }
  }
  for (const op of Object.values(operations)) {
    if (families[op.family].kind === 'atomic' && !op.property) {
      throw new Error('Missing property assignment for ' + op.id);
    }
    const family = families[op.family];
    const slug = (label) => label.toLowerCase().replaceAll(' ', '-');
    const group = family.kind === 'atomic' ? slug(op.property) : family.folder;
    const expected = [op.scope, family.kind, slug(targets[op.target]), group, op.id.toLowerCase() + '.yaml'].join('/');
    if (op.source !== expected) throw new Error('Misplaced operation ' + op.id);
  }
  if (sources.length !== Object.keys(operations).length) throw new Error('Unknown operation family');
  const coverage = await Promise.all(
    cases.map(async ({ id }) => JSON.parse(await readFile(join(dataDirectory, id, 'coverage.json'), 'utf8'))),
  );
  return { families, targets, operations, coverage };
}
