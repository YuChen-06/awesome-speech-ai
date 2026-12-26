import assert from 'node:assert/strict';
import test from 'node:test';
import { findPublicBoundaryProblems, isPrivateMaintenancePath } from './check-public-boundary.mjs';

test('blocks local reference, agent workspace, cache, and log artifacts', () => {
  for (const path of [
    '.references/awesome-go/CONTRIBUTING.md',
    '.codex/session.json',
    '.claude/settings.json',
    '.opencode/state.json',
    '.cache/lychee/cache',
    '.scratch/notes.md',
    '.tmp/report.json',
    'lychee-report.md',
    'lychee/cache.db',
    '.lycheecache',
    'RULES.md',
    'debug.log',
    'scripts/tmp-output.json.tmp',
  ]) {
    assert.equal(isPrivateMaintenancePath(path), true, path);
  }
});

test('allows public repository documentation and maintenance scripts', () => {
  for (const path of [
    'README.md',
    'CONTRIBUTING.md',
    'docs/maintenance.md',
    'scripts/check-papers.mjs',
    '.github/workflows/quality.yml',
    '.gitignore',
  ]) {
    assert.equal(isPrivateMaintenancePath(path), false, path);
  }
});

test('deduplicates reported leaked paths', () => {
  assert.deepEqual(
    findPublicBoundaryProblems(['README.md', 'debug.log', 'debug.log', '.opencode/a.json']),
    ['debug.log', '.opencode/a.json'],
  );
});
