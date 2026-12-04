import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const checker = fileURLToPath(new URL('./check-license-audit.mjs', import.meta.url));
const zones = ['UTC', 'Asia/Taipei', 'America/Los_Angeles', 'Pacific/Kiritimati'];
const slug = 'https://example.test/resource-';

async function fixture(t, dates) {
  const cwd = await mkdtemp(join(tmpdir(), 'speech-audit-date-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  await mkdir(join(cwd, 'docs'));
  const entries = dates.map((checkedOn, index) => ({
    url: slug + index,
    checkedOn,
    artifacts: [
      {
        kind: 'code', status: 'declared', scope: 'Synthetic fixture', terms: 'MIT',
        sources: ['https://example.test/license'],
      },
      ...['weights', 'data'].map(kind => ({
        kind, status: 'not-reviewed', scope: 'Not tested', terms: null, sources: [],
      })),
    ],
  }));
  const readme = '# Catalog\n\n## Fixture\n\n' +
    entries.map(({ url }, i) => `- [Item ${i}](${url})`).join('\n') + '\n';
  await Promise.all([
    writeFile(join(cwd, 'README.md'), readme),
    writeFile(join(cwd, 'README.zh.md'), readme),
    writeFile(join(cwd, 'docs/license-audit.json'), JSON.stringify({ schemaVersion: 1, entries })),
  ]);
  return cwd;
}

function validate(cwd, tz) {
  const result = spawnSync(process.execPath, [checker], {
    cwd, env: { ...process.env, TZ: tz }, encoding: 'utf8', timeout: 5000,
  });
  assert.ifError(result.error);
  assert.equal(result.signal, null);
  return result;
}

test('accepts leap day, DST transition dates, and year rollover consistently across time zones', async t => {
  const cwd = await fixture(t, [
    '2000-02-29', '2024-02-29', '2026-03-08',
    '2026-11-01', '2026-12-31', '2027-01-01',
  ]);
  const outcomes = zones.map(tz => validate(cwd, tz));
  for (const outcome of outcomes) {
    assert.equal(outcome.status, 0, outcome.stderr);
    assert.equal(outcome.stdout, outcomes[0].stdout);
  }
  assert.match(outcomes[0].stdout, /6\/6 entries recorded/);
});

for (const date of [
  '1900-02-29', '2026-02-29', '2026-04-31', '2026-13-01',
  '2026-2-09', '2026-12-04T00:00:00+08:00', '2026-12-04 ',
]) {
  test(`rejects the invalid or non-date-only value "${date}"`, async t => {
    const cwd = await fixture(t, [date]);
    for (const zone of zones) {
      const result = validate(cwd, zone);
      assert.equal(result.status, 1, `${zone}: ${result.stdout}`);
      assert.match(result.stderr, /Invalid UTC check date:/);
    }
  });
}
