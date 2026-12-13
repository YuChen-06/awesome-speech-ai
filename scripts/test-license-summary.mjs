import assert from 'node:assert/strict';
import test from 'node:test';
import { escapeCell, formatArtifact, renderSummary, summarize } from './render-license-summary.mjs';

const ledger = {
  entries: [
    {
      url: 'https://example.com/tool',
      artifacts: [
        { kind: 'code', status: 'declared', terms: 'MIT' },
        { kind: 'weights', status: 'restricted', terms: 'CC-BY-NC-4.0' },
        { kind: 'data', status: 'not-reviewed', terms: null },
        { kind: 'access', status: 'restricted', terms: 'Gated access' },
      ],
    },
    {
      url: 'https://example.com/tool-two',
      artifacts: [
        { kind: 'code', status: 'unclear', terms: null },
        { kind: 'weights', status: 'explicit-unknown', terms: null, scope: 'base' },
        { kind: 'weights', status: 'restricted', terms: 'CC-BY-NC-4.0', scope: 'large' },
        { kind: 'data', status: 'declared', terms: 'CC-BY-4.0 | CC-BY-SA-4.0' },
      ],
    },
  ],
};

const entries = [
  { title: 'Tool | One', url: 'https://example.com/tool' },
  { title: 'Tool Two', url: 'https://example.com/tool-two' },
];

test('escapes table separators', () => {
  assert.equal(escapeCell('A | B'), 'A \\| B');
});

test('formats each artifact status', () => {
  assert.equal(formatArtifact({ status: 'declared', terms: 'MIT' }), 'MIT');
  assert.equal(formatArtifact({ status: 'restricted', terms: 'CC-BY-NC-4.0' }), 'CC-BY-NC-4.0 †');
  assert.equal(formatArtifact({ status: 'unclear' }), 'Unclear');
  assert.equal(formatArtifact({ status: 'explicit-unknown' }), 'Unknown upstream');
  assert.equal(formatArtifact({ status: 'not-reviewed' }), 'Not reviewed');
});

test('builds one row per catalog entry in order', () => {
  const { rows, evidenced } = summarize(entries, ledger);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].code, 'MIT');
  assert.equal(rows[0].weights, 'CC-BY-NC-4.0 †');
  assert.equal(rows[0].access, 'Gated access †');
  assert.equal(rows[1].weights, 'base: Unknown upstream; large: CC-BY-NC-4.0 †');
  assert.equal(rows[1].data, 'CC-BY-4.0 \\| CC-BY-SA-4.0');
  assert.equal(evidenced, 7);
});

test('fails when a catalog entry has no ledger record', () => {
  assert.throws(() => summarize([{ title: 'Missing', url: 'https://example.com/missing' }], ledger), /Missing ledger record/u);
});

test('renders a deterministic table with escaped titles', () => {
  const output = renderSummary(entries, ledger);
  assert.match(output, /^\| Entry \| Code \| Weights \| Data \| Access \|$/mu);
  assert.match(output, /Tool \\\| One/u);
  assert.match(output, /The catalog has \*\*2 entries\*\*/u);
  assert.equal(output, renderSummary(entries, ledger));
});
