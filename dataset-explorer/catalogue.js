import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';

const yaml = async (path) => parse(await readFile(path, 'utf8'));

export async function loadCatalogue(root, dataDirectory, cases) {
  const { families, targets } = await yaml(join(root, 'taxonomy.yaml'));
  const operations = {};
  for (const { folder } of Object.values(families)) {
    const path = join(root, 'operations', folder);
    for (const file of (await readdir(path)).filter((name) => name.endsWith('.yaml')).sort()) {
      const op = await yaml(join(path, file));
      operations[op.id] = op;
    }
  }
  const coverage = await Promise.all(
    cases.map(async ({ id }) => JSON.parse(await readFile(join(dataDirectory, id, 'coverage.json'), 'utf8'))),
  );
  return { families, targets, operations, coverage };
}
