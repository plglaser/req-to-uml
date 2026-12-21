import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadCatalogue } from './catalogue.js';
import { dataset, handler, fail, json, listen } from '../ui-shared/server.js';

export function createRequestHandler(options = {}) {
  const { catalog, loadCase, diagram, dataDirectory } = dataset(options.dataDirectory);
  const catalogueDirectory =
    options.catalogueDirectory ?? resolve(import.meta.dirname, '../operation-catalogue');
  return handler(import.meta.dirname, async ({ request, response, url, parts }) => {
    if (request.method !== 'GET') throw fail(405, 'The explorer is read-only.');
    if (url.pathname === '/api/operations') {
      return json(response, 200, await loadCatalogue(catalogueDirectory, dataDirectory, await catalog()));
    }
    const example = /^\/api\/examples\/([A-Z]+(?:-[A-Z0-9]+)+-(?:before|after)\.svg)$/.exec(url.pathname);
    if (example) {
      try {
        const svg = await readFile(resolve(catalogueDirectory, 'generated/examples', example[1]));
        response.writeHead(200, { 'Content-Type': 'image/svg+xml' });
        return response.end(svg);
      } catch (error) {
        if (error.code === 'ENOENT') throw fail(404, 'Catalogue diagram missing.');
        throw error;
      }
    }
    if (url.pathname === '/api/case-names')
      return json(
        response,
        200,
        (await catalog()).map((c) => c.id),
      );
    if (url.pathname === '/api/catalog') return json(response, 200, await catalog());

    if (parts[0] === 'api' && parts[1] === 'cases' && parts.length === 3) {
      return json(response, 200, await loadCase(parts[2]));
    }
    if (
      parts[0] === 'api' &&
      parts[1] === 'cases' &&
      parts[3] === 'models' &&
      parts[5] === 'diagram.svg' &&
      parts.length === 6
    ) {
      const caseData = await loadCase(parts[2]);
      const variant = caseData.variants.find((variant) => variant.id === parts[4]);

      return diagram(response, caseData, variant);
    }
    throw fail(404, 'Not found.');
  });
}
export const createApp = (options) => http.createServer(createRequestHandler(options));
if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename)
  listen(createApp(), 'Dataset Explorer', 3210);
