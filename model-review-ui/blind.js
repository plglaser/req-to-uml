import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fail } from '../ui-shared/server.js';

const digest = (value) => createHash('sha256').update(value).digest('hex');
export function reviewerName(value) {
  if (typeof value !== 'string' || !value.trim() || value.length > 100)
    throw fail(400, 'Enter a reviewer ID of up to 100 characters.');
  return value.trim();
}
export function candidates(data, reviewer) {
  return data.variants
    .map((model) => ({
      token: digest(JSON.stringify([reviewer, data.id, model.id])).slice(0, 16),
      model,
    }))
    .sort(
      (a, b) =>
        Number(b.model.role === 'baseline') - Number(a.model.role === 'baseline') ||
        a.token.localeCompare(b.token),
    );
}
function scope(data, model) {
  return model.role === 'baseline' ? data.requirements.map((r) => r.id) : model.affected_requirement_ids;
}
function materials(data, model, baseline) {
  return {
    source_sha256: model.source_sha256,
    baseline_sha256: baseline.source_sha256,
    requirements_sha256: data.requirements_sha256,
    specification_sha256: data.specification_sha256,
    focus_ids: scope(data, model),
  };
}
function matches(record, expected) {
  return Object.entries(expected).every(
    ([key, value]) => JSON.stringify(record[key]) === JSON.stringify(value),
  );
}
export function assignment(data, reviewer, records) {
  const list = candidates(data, reviewer);
  const baseline = list[0].model;
  const queue = list.map(({ token, model }) => {
    const record = records?.[model.id];
    return {
      token,
      baseline: model === baseline,
      focus_ids: scope(data, model),
      source: model.source,
      source_sha256: model.source_sha256,
      preview_may_be_stale: model.preview_may_be_stale,
      stale: !!record && !matches(record, materials(data, model, baseline)),
      review: record && {
        revision: record.revision,
        state: record.state,
        decision: record.decision,
        extra_ids: record.extra_ids,
        notes: record.notes,
      },
    };
  });
  const { specification, requirements, requirements_sha256, specification_sha256 } = data;
  return { specification, requirements, requirements_sha256, specification_sha256, queue };
}
const fileFor = (directory, reviewer) => join(directory, digest(reviewer) + '.json');
export async function readRecords(directory, reviewer) {
  try {
    const file = JSON.parse(await readFile(fileFor(directory, reviewer), 'utf8'));
    if (
      file.schema_version === 2 &&
      file.reviewer === reviewer &&
      file.reviews &&
      typeof file.reviews === 'object' &&
      !Array.isArray(file.reviews)
    )
      return file.reviews;
  } catch (error) {
    if (error.code === 'ENOENT') return {};
  }
  throw fail(500, 'Cannot read this reviewer file. Existing reviews were not changed.');
}

function validate(input, data, focus) {
  if (!Number.isSafeInteger(input.revision) || input.revision < 0) throw fail(400, 'Invalid revision.');
  if (!['draft', 'complete'].includes(input.state)) throw fail(400, 'Invalid state.');
  if (
    !['valid', 'invalid', 'undetermined'].includes(input.decision) &&
    !(input.state === 'draft' && input.decision === 'not_reviewed')
  )
    throw fail(400, 'Choose a verdict.');
  if (typeof input.notes !== 'string' || input.notes.length > 20000) throw fail(400, 'Invalid notes.');
  const ids = input.extra_ids;
  if (
    !Array.isArray(ids) ||
    new Set(ids).size !== ids.length ||
    ids.some((id) => focus.includes(id) || !data.requirements.some((r) => r.id === id))
  )
    throw fail(400, 'Invalid additional requirements.');
}

// Only saves for the same reviewer need to wait for each other.
const writers = new Map();
export async function save(directory, reviewer, data, token, input) {
  const list = candidates(data, reviewer);
  const model = list.find((c) => c.token === token)?.model;
  if (!model) throw fail(404, 'Candidate not found.');
  const expected = materials(data, model, list[0].model);
  if (!matches(input, expected)) throw fail(409, 'Review materials changed. Reload before saving.');
  validate(input, data, expected.focus_ids);
  const path = fileFor(directory, reviewer);
  const previous = writers.get(path) || Promise.resolve();
  const operation = previous
    .catch(() => {})
    .then(async () => {
      const reviews = await readRecords(directory, reviewer);
      const records = (reviews[data.id] ??= {});
      const current = records[model.id];
      if (current?.state === 'complete') throw fail(409, 'Submitted reviews are locked.');
      if (current && !matches(current, expected))
        throw fail(409, 'Saved review belongs to an earlier dataset.');
      if ((current?.revision ?? 0) !== input.revision)
        throw fail(409, 'Another tab changed this review. Copy your notes and reload.');
      const now = new Date().toISOString();
      const revision = input.revision + 1;
      records[model.id] = {
        protocol: 'focused-v1',
        case_id: data.id,
        model_id: model.id,
        ...expected,
        state: input.state,
        decision: input.decision,
        extra_ids: input.extra_ids,
        notes: input.notes,
        revision,
        created_at: current?.created_at || now,
        updated_at: now,
      };
      await mkdir(directory, { recursive: true });
      const temporary = path + '.' + randomUUID() + '.tmp';
      try {
        await writeFile(temporary, JSON.stringify({ schema_version: 2, reviewer, reviews }, null, 2) + '\n', {
          flag: 'wx',
          mode: 0o600,
        });
        await rename(temporary, path);
      } finally {
        await rm(temporary, { force: true });
      }
      return { revision };
    });
  writers.set(path, operation);
  try {
    return await operation;
  } finally {
    if (writers.get(path) === operation) writers.delete(path);
  }
}
