import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
const hash = (value) => createHash('sha256').update(value).digest('hex');
export const fail = (status, message) => Object.assign(new Error(message), { status });
export const json = (response, status, value) => {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(value));
};

export function dataset(dataDirectory = resolve(import.meta.dirname, '../model-variations')) {
  async function catalog() {
    const entries = await readdir(dataDirectory, { withFileTypes: true });
    const cases = [];
    for (const entry of entries.filter((entry) => entry.isDirectory())) {
      let raw;
      try {
        raw = await readFile(join(dataDirectory, entry.name, 'manifest.json'), 'utf8');
      } catch (error) {
        if (error.code === 'ENOENT') continue;
        throw error;
      }
      const manifest = JSON.parse(raw);
      cases.push({ id: entry.name, name: manifest.case, variants: manifest.variants });
    }
    return cases.sort((a, b) => a.name.localeCompare(b.name));
  }

  async function loadCase(caseId) {
    const entry = (await catalog()).find((entry) => entry.id === caseId);
    if (!entry) throw fail(404, 'Case not found.');
    const root = join(dataDirectory, caseId);
    const [manifestText, description, specification, requirementsText] = await Promise.all([
      readFile(join(root, 'manifest.json'), 'utf8'),
      readFile(join(root, 'description.md'), 'utf8'),
      readFile(join(root, 'specification.md'), 'utf8'),
      readFile(join(root, 'requirements.json'), 'utf8'),
    ]);
    const manifest = JSON.parse(manifestText);
    const variants = await Promise.all(
      manifest.variants.map(async (variant) => {
        // Only manifest-listed model files are exposed through the API.
        const source = await readFile(join(root, variant.file), 'utf8');
        const source_sha256 = hash(source);
        return { ...variant, source, source_sha256, preview_may_be_stale: source_sha256 !== variant.sha256 };
      }),
    );
    return {
      id: caseId,
      name: manifest.case,
      description,
      specification,
      specification_sha256: hash(specification),
      requirements: JSON.parse(requirementsText),
      requirements_sha256: hash(requirementsText),
      ground_truth_status: manifest.ground_truth_status,
      baseline_edits: manifest.baseline_edits,
      variants,
    };
  }

  async function diagram(response, data, model) {
    if (!model) throw fail(404, 'Model not found.');
    try {
      const preview = await readFile(join(dataDirectory, data.id, model.preview));
      response.writeHead(200, { 'Content-Type': 'image/svg+xml' });
      response.end(preview);
    } catch (error) {
      if (error.code === 'ENOENT') throw fail(404, 'SVG preview missing. Re-render the PlantUML models.');
      throw error;
    }
  }
  return { catalog, loadCase, diagram, dataDirectory };
}

export function handler(directory, routes) {
  return async (request, response) => {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
    );
    try {
      const host = request.headers.host;
      if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host || ''))
        throw fail(403, 'Use the local server address.');
      const origin = request.headers.origin;
      if (origin && origin !== `http://${host}`) throw fail(403, 'Cross-origin requests are not allowed.');
      const url = new URL(request.url, `http://${host}`);
      const parts = url.pathname.split('/').filter(Boolean).map(decodeURIComponent);

      if (parts[0] === 'api') {
        await routes({ request, response, url, parts });
        return;
      }
      if (request.method === 'GET') {
        const asset = /^\/assets\/[a-zA-Z0-9_-]+\.(js|css)$/.exec(url.pathname);
        if (url.pathname === '/' || asset) {
          const file = asset ? url.pathname.slice(1) : 'index.html';
          const type = asset ? (asset[1] === 'css' ? 'text/css' : 'text/javascript') : 'text/html';
          const body = await readFile(join(directory, 'dist', file));
          response.writeHead(200, { 'Content-Type': type + '; charset=utf-8' });
          return response.end(body);
        }
      }
      throw fail(404, 'Not found.');
    } catch (error) {
      if (!error.status) console.error(error);
      json(response, error.status || 500, {
        error: error.status ? error.message : 'Local server error. See the terminal for details.',
      });
    }
  };
}

export function listen(app, title, defaultPort) {
  const port = Number(process.env.PORT || defaultPort);
  app.on('error', (error) => {
    console.error(
      error.code === 'EADDRINUSE' ? 'Port ' + port + ' is in use. Set PORT to another port.' : error.message,
    );
    process.exitCode = 1;
  });
  app.listen(port, '127.0.0.1', () => console.log(title + ' http://127.0.0.1:' + port));
}
