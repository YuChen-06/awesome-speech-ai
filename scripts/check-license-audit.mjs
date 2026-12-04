import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const args = process.argv.slice(2);
assert(args.length === 0 || (args.length === 1 && args[0] === '--remaining'),
  'Usage: node scripts/check-license-audit.mjs [--remaining]');

const kinds = new Set(['code', 'weights', 'data', 'access']);
const requiredKinds = ['code', 'weights', 'data'];
const statuses = new Set(['declared', 'restricted', 'explicit-unknown', 'unclear', 'not-reviewed']);
const hasTerms = new Set(['declared', 'restricted']);

function isText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isEvidence(link) {
  if (!isText(link) || link !== link.trim()) return false;
  try {
    const url = new URL(link);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}

function scanReadme(content) {
  const entries = [];
  let section = '';
  for (const line of content.split(/\r?\n/u)) {
    const heading = line.match(/^#{2,3} (.+)$/u);
    if (heading) section = heading[1];
    // Use the same primary-entry syntax as the bilingual structure check.
    const entry = line.match(/^- \[([^\]]+)\]\((https?:\/\/[^)]+)\)/iu);
    if (entry) entries.push({ title: entry[1], url: entry[2], section });
  }
  return entries;
}

const [english, chinese, ledgerText] = await Promise.all([
  readFile('README.md', 'utf8'),
  readFile('README.zh.md', 'utf8'),
  readFile('docs/license-audit.json', 'utf8'),
]);
const entries = scanReadme(english);
const primaryUrls = new Set(entries.map(x => x.url));
assert(primaryUrls.size > 0 && primaryUrls.size === entries.length,
  'Audit inventory must have unique primary URLs');
assert.deepEqual(scanReadme(chinese).map(x => x.url), entries.map(x => x.url),
  'Audit inventory differs between README languages');

const ledger = JSON.parse(ledgerText);
assert(ledger.schemaVersion === 1 && Array.isArray(ledger.entries), 'Unsupported audit ledger');
const seen = new Set();
let evidencedArtifacts = 0;
for (const row of ledger.entries) {
  const where = row.url;
  assert(primaryUrls.has(where), `Audit URL is not a current catalog entry: ${where}`);
  assert(!seen.has(where), `Duplicate audit URL: ${where}`);
  seen.add(where);
  const date = row.checkedOn;
  assert(typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/u.test(date) &&
    Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date,
  `Invalid UTC check date: ${where}`);
  assert(Array.isArray(row.artifacts), `Missing artifact records: ${where}`);
  for (const kind of requiredKinds) {
    assert(row.artifacts.some(x => x.kind === kind), `Missing ${kind} status: ${where}`);
  }

  const scopes = new Set();
  let checked = 0;
  for (const {kind, status, scope, terms, sources, note, sourceBlob} of row.artifacts) {
    const detail = `${where} / ${kind} / ${scope}`;
    assert(kinds.has(kind) && statuses.has(status) && isText(scope), `Invalid artifact record: ${detail}`);
    const key = `${kind}: ${scope.trim()}`;
    assert(!scopes.has(key), `Duplicate artifact scope: ${detail}`);
    scopes.add(key);
    assert(hasTerms.has(status) ? isText(terms) : terms === null, `Invalid or unsupported terms: ${detail}`);
    assert(Array.isArray(sources) && sources.every(isEvidence) && new Set(sources).size === sources.length,
      `Invalid evidence links: ${detail}`);
    assert(status === 'not-reviewed' ? sources.length === 0 : sources.length > 0,
      `Evidence must match review status: ${detail}`);
    if (note !== undefined) assert(isText(note), `Invalid note: ${detail}`);
    if (sourceBlob !== undefined) {
      assert(sources.length > 0 && typeof sourceBlob === 'string' && /^[a-f0-9]{40}$/u.test(sourceBlob),
        `Invalid Git blob identifier: ${detail}`);
    }
    if (status !== 'not-reviewed') checked++;
  }
  assert(checked > 0, `An audit record needs at least one sourced check: ${where}`);
  evidencedArtifacts += checked;
}

const remaining = entries.filter(x => !seen.has(x.url));
if (args[0] === '--remaining') {
  for (const {section, title, url} of remaining) console.log(`${section}\t${title}\t${url}`);
} else {
  if (remaining.length > 0) {
    console.error(`License audit incomplete: ${seen.size}/${entries.length} entries recorded.`);
    for (const {section, url} of remaining) console.error(`${section}\t${url}`);
    process.exitCode = 1;
  } else {
    console.log(`License audit OK: ${seen.size}/${entries.length} entries recorded; ${evidencedArtifacts} artifact statements have evidence.`);
  }
}
