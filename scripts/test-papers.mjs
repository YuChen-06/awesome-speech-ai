import assert from 'node:assert/strict';
import test from 'node:test';
import { findPaperProblems, parsePapers, arxivId, doiId } from './check-papers.mjs';

const en = [
  '- **Alpha** (2024), Kim et al. [pdf](https://arxiv.org/abs/2401.00001) [code](https://github.com/a/b) - First entry.',
  '- **Beta** (2025), [pdf](https://aclanthology.org/2025.acl-long.1/) - Venue page without authors.',
];
const zh = [
  '- **Alpha** (2024), Kim et al. [pdf](https://arxiv.org/abs/2401.00001) [code](https://github.com/a/b) - 第一条。',
  '- **Beta** (2025), [pdf](https://aclanthology.org/2025.acl-long.1/) - 无作者的会议页面。',
];

test('aligned bilingual paper lists pass', () => {
  assert.deepEqual(findPaperProblems(en.join('\n'), zh.join('\n'), 2026), []);
});

test('parses entries with and without authors', () => {
  const papers = parsePapers(en.join('\n'));
  assert.equal(papers.length, 2);
  assert.equal(papers[0].arxiv, '2401.00001');
  assert.equal(papers[1].authors, '');
  assert.equal(papers[1].secondary, '');
});

test('reports title, year, and link drift between languages', () => {
  const broken = [
    '- **Alpha renamed** (2024), Kim et al. [pdf](https://arxiv.org/abs/2401.00001) [code](https://github.com/a/b) - 第一条。',
    '- **Beta** (2024), [pdf](https://aclanthology.org/2025.acl-long.1/) - 无作者的会议页面。',
  ];
  const problems = findPaperProblems(en.join('\n'), broken.join('\n'), 2026);
  assert.ok(problems.some((p) => p.includes('title differs')));
  assert.ok(problems.some((p) => p.includes('year differs')));
});

test('reports duplicate arXiv identifiers and titles', () => {
  const dup = [
    en[0],
    '- **Alpha** (2024), Kim et al. [pdf](https://arxiv.org/abs/2401.00001) - Duplicate.',
  ];
  const problems = findPaperProblems(dup.join('\n'), dup.join('\n'), 2026);
  assert.ok(problems.some((p) => p.includes('duplicate title')));
  assert.ok(problems.some((p) => p.includes('duplicate arXiv ID')));
});

test('rejects unrecognized hosts and implausible years', () => {
  const bad = ['- **Gamma** (2035), Doe et al. [pdf](https://example.com/paper.pdf) - Odd entry.'];
  const problems = findPaperProblems(bad.join('\n'), bad.join('\n'), 2026);
  assert.ok(problems.some((p) => p.includes('unexpected paper host')));
  assert.ok(problems.some((p) => p.includes('implausible year')));
});

test('extracts arXiv and DOI identifiers', () => {
  assert.equal(arxivId('https://arxiv.org/pdf/2501.12345v2'), '2501.12345');
  assert.equal(arxivId('https://aclanthology.org/2025.acl-long.1/'), null);
  assert.equal(doiId('https://doi.org/10.1109/ICASSP.2024.123'), '10.1109/icassp.2024.123');
});

test('throws on a malformed paper line', () => {
  assert.throws(() => parsePapers('- **Missing links** (2024) - No pdf.'), /Unparseable/u);
});
