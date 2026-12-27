import assert from 'node:assert/strict';
import test from 'node:test';
import {
  archivedUrlSet,
  findEntryProblems,
  normalizeEntryTitle,
  normalizeEntryUrl,
} from './check-readme-entries.mjs';

test('normalizes GitHub URL variants without merging different subpaths', () => {
  assert.equal(
    normalizeEntryUrl('http://www.GitHub.com/Owner/Repo.git/'),
    'https://github.com/owner/repo',
  );
  assert.equal(
    normalizeEntryUrl('https://github.com/Owner/Repo?tab=readme#install'),
    'https://github.com/owner/repo?tab=readme',
  );
  assert.notEqual(
    normalizeEntryUrl('https://github.com/owner/repo'),
    normalizeEntryUrl('https://github.com/owner/repo/issues'),
  );
});

test('normalizes Hugging Face short links and model IDs', () => {
  assert.equal(
    normalizeEntryUrl('https://hf.co/Owner/Model/'),
    'https://huggingface.co/owner/model',
  );
  assert.equal(
    normalizeEntryUrl('https://huggingface.co/Datasets/Owner/Corpus.git'),
    'https://huggingface.co/datasets/owner/corpus',
  );
  assert.notEqual(
    normalizeEntryUrl('https://huggingface.co/owner/model'),
    normalizeEntryUrl('https://huggingface.co/datasets/owner/model'),
  );
});

test('normalizes query parameter order and whitespace', () => {
  assert.equal(
    normalizeEntryUrl('https://example.com/path/?b=2&a=1#part'),
    'https://example.com/path?a=1&b=2',
  );
  assert.equal(normalizeEntryTitle('  Speech\t  Model  '), 'speech model');
});

test('reports duplicate normalized URLs and titles', () => {
  const text = [
    '- [Model](https://github.com/Owner/Repo) - First.',
    '- [Other](http://www.github.com/owner/repo.git/) - Same repository.',
    '- [Model](https://example.com/new) - Duplicate title.',
  ].join('\n');
  const problems = findEntryProblems('README.md', text, new Set());
  assert.ok(problems.some((problem) => problem.includes('Duplicate README url')));
  assert.ok(problems.some((problem) => problem.includes('Duplicate README title')));
});

test('reports archived resources matched through URL variants', () => {
  const archived = archivedUrlSet('- [Old](https://huggingface.co/Owner/Model)\n');
  const text = '- [Again](https://hf.co/owner/model/) - Old entry.\n';
  const problems = findEntryProblems('README.zh.md', text, archived);
  assert.ok(problems.some((problem) => problem.includes('Archived resource is listed again')));
});

test('reports archived URLs in paper secondary links and repository subpaths', () => {
  const archived = archivedUrlSet('- [Old](https://github.com/facebookresearch/fairseq)\n');
  const text = [
    '- **Paper** (2021), Doe et al. [pdf](https://arxiv.org/abs/2101.00001) [code](https://github.com/facebookresearch/fairseq/tree/main/examples/foo) - Description.',
  ].join('\n');
  const problems = findEntryProblems('README.md', text, archived);
  assert.ok(problems.some((problem) => problem.includes('Archived URL is linked')));
});
