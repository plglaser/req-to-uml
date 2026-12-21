import http from 'node:http';
import { resolve } from 'node:path';
import { dataset, handler, fail, json, listen } from '../ui-shared/server.js';
import { assignment, candidates, reviewerName, save, readRecords } from './blind.js';

async function readBody(request) {
  let length = 0;
  const chunks = [];
  for await (const chunk of request) {
    length += chunk.length;
    if (length > 1024 * 1024) throw fail(413, 'Review exceeds 1 MB.');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw fail(400, 'Invalid JSON.');
  }
}

export function createRequestHandler({
  dataDirectory,
  reviewsDirectory = process.env.REVIEWS_DIR || resolve(import.meta.dirname, '../.data/reviews'),
} = {}) {
  const { catalog, loadCase, diagram } = dataset(dataDirectory);
  return handler(import.meta.dirname, async ({ request, response, url, parts }) => {
    if (request.method === 'GET' && url.pathname === '/api/case-names')
      return json(
        response,
        200,
        (await catalog()).map((c) => c.id),
      );
    if (parts[1] !== 'blind' || ![3, 4].includes(parts.length)) throw fail(404, 'Not found.');
    if (request.method === 'GET') {
      const reviewer = reviewerName(url.searchParams.get('reviewer'));
      const data = await loadCase(parts[2]);
      if (parts.length === 3) {
        const records = await readRecords(reviewsDirectory, reviewer);
        return json(response, 200, assignment(data, reviewer, records[data.id]));
      }
      const candidate = candidates(data, reviewer).find((c) => c.token === parts[3]);
      return diagram(response, data, candidate?.model);
    }
    if (request.method === 'PUT' && parts.length === 4) {
      if (request.headers['content-type']?.split(';')[0] !== 'application/json')
        throw fail(415, 'Use application/json.');
      const input = await readBody(request);
      const reviewer = reviewerName(input?.reviewer);
      const data = await loadCase(parts[2]);
      return json(response, 200, await save(reviewsDirectory, reviewer, data, parts[3], input));
    }
    throw fail(404, 'Not found.');
  });
}
export const createApp = (options) => http.createServer(createRequestHandler(options));
if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename)
  listen(createApp(), 'Model Review', 3211);
