import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';

const yaml = async (path) => parse(await readFile(path, 'utf8'));

export async function loadCatalogue(root, dataDirectory, cases) {
  const { families, targets, properties } = await yaml(join(root, 'taxonomy.yaml'));
  const operations = {};
  const targetOrder = Object.keys(targets);
  for (const { folder } of Object.values(families)) {
    const path = join(root, 'operations', folder);
    const files = (await readdir(path)).filter((name) => name.endsWith('.yaml'));
    const members = await Promise.all(files.map((file) => yaml(join(path, file))));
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
  }
  const coverage = await Promise.all(
    cases.map(async ({ id }) => JSON.parse(await readFile(join(dataDirectory, id, 'coverage.json'), 'utf8'))),
  );
  return { families, targets, operations, coverage };
}
