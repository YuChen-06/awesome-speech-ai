import assert from 'node:assert/strict';
import test from 'node:test';
import { findAuthorProblems, findPaperProblems, parsePapers, arxivId, doiId } from './check-papers.mjs';

const en = [
  '- **Alpha** (2024), Kim et al. [pdf](https://arxiv.org/abs/2401.00001) [code](https://github.com/a/b) - First entry.',
  '- **Beta** (2025), Garcia et al. [pdf](https://aclanthology.org/2025.acl-long.1/) - Venue page.',
];
const zh = [
  '- **Alpha** (2024), Kim et al. [pdf](https://arxiv.org/abs/2401.00001) [code](https://github.com/a/b) - 第一条。',
  '- **Beta** (2025), Garcia et al. [pdf](https://aclanthology.org/2025.acl-long.1/) - 会议页面。',
];

const inDetails = (...lines) => ['<details>', '', ...lines, '', '</details>'].join('\n');
test('aligned bilingual paper lists inside details pass', () => {
  assert.deepEqual(
    findPaperProblems(inDetails(...en), inDetails(...zh), 2026),
    [],
  );
});
test('requires paper entries to be inside details blocks', () => {
  const problems = findPaperProblems(en.join('\n'), zh.join('\n'), 2026);
  assert.equal(
    problems.filter((problem) => problem.includes('outside a <details> block')).length,
    4,
  );
});

test('flags unbalanced, inline, and indented details placement', () => {
  const inline = `<details><summary>Topic</summary>\n\n${en[0]}\n\n</details>`;
  assert.deepEqual(findPaperProblems(inline, inline, 2026), []);

  const unclosed = `<details>\n\n${en[0]}`;
  const unclosedProblems = findPaperProblems(unclosed, unclosed, 2026);
  assert.ok(unclosedProblems.some((problem) => problem.includes('unclosed <details> block')));

  const extraClose = `${inDetails(en[0])}\n</details>`;
  const extraProblems = findPaperProblems(extraClose, extraClose, 2026);
  assert.ok(extraProblems.some((problem) => problem.includes('unexpected closing </details>')));

  const indentedLine = en[0].replace(/^- /u, '  - ');
  const indented = inDetails(indentedLine);
  const indentedProblems = findPaperProblems(indented, indented, 2026);
  assert.ok(indentedProblems.some((problem) => problem.includes('must not be indented')));
});

test('parses entries with and without secondary links', () => {
  const papers = parsePapers(en.join('\n'));
  assert.equal(papers.length, 2);
  assert.equal(papers[0].arxiv, '2401.00001');
  assert.equal(papers[0].authors, 'Kim et al.');
  assert.equal(papers[1].authors, 'Garcia et al.');
  assert.equal(papers[1].secondary, '');
});

test('reports title, author, year, and link drift between languages', () => {
  const broken = [
    '- **Alpha renamed** (2024), Kim 等 [pdf](https://arxiv.org/abs/2401.00001) [code](https://github.com/a/b) - 第一条。',
    '- **Beta** (2024), Garcia et al. [pdf](https://aclanthology.org/2025.acl-long.1/) - 会议页面。',
  ];
  const problems = findPaperProblems(en.join('\n'), broken.join('\n'), 2026);
  assert.ok(problems.some((p) => p.includes('title differs')));
  assert.ok(problems.some((p) => p.includes('authors differ')));
  assert.ok(problems.some((p) => p.includes('year differs')));
});

test('reports missing and malformed author fields', () => {
  const missing = [
    en[0],
    '- **Beta** (2025), [pdf](https://aclanthology.org/2025.acl-long.1/) - No author.',
  ];
  const missingProblems = findPaperProblems(missing.join('\n'), missing.join('\n'), 2026);
  assert.ok(missingProblems.some((p) => p.includes('missing authors')));

  assert.deepEqual(findAuthorProblems('Kim et al.'), []);
  assert.deepEqual(findAuthorProblems('Tal and Adi'), []);
  assert.deepEqual(findAuthorProblems('Ant Group'), []);
  assert.ok(findAuthorProblems('Kim et al').some((p) => p.includes('malformed')));
  assert.ok(findAuthorProblems('Kim et al.,').some((p) => p.includes('trailing punctuation')));
  assert.ok(findAuthorProblems('Kim  et al.').some((p) => p.includes('repeated whitespace')));
  assert.ok(findAuthorProblems(' Kim et al.').some((p) => p.includes('whitespace')));
  assert.ok(findAuthorProblems('Kim 等').some((p) => p.includes('Chinese characters')));
  assert.ok(findAuthorProblems('ACL').some((p) => p.includes('venue or publication label')));
  assert.ok(findAuthorProblems('IEEE JSTSP').some((p) => p.includes('venue or publication label')));
  for (const label of [
    'arXiv',
    'TASLP',
    'ASRU',
    'Odyssey',
    'ISMIR',
    'WASPAA',
    'Workshop',
    'Symposium',
    'Preprint',
    'Technical Report',
  ]) {
    assert.ok(
      findAuthorProblems(label).some((p) => p.includes('venue or publication label')),
      `expected venue label rejection for ${label}`,
    );
  }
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

test('detects duplicate identifiers in primary or secondary links', () => {
  const lines = [
    '- **Alpha** (2025), Kim et al. [pdf](https://arxiv.org/abs/2501.00001) - First.',
    '- **Beta** (2025), Lee et al. [pdf](https://aclanthology.org/2025.acl-long.1/) [arxiv](https://arxiv.org/abs/2501.00001) - Second.',
    '- **Gamma** (2025), Park et al. [pdf](https://doi.org/10.1234/abc) - Third.',
    '- **Delta** (2025), Han et al. [pdf](https://aclanthology.org/2025.acl-long.2/) [doi](https://doi.org/10.1234/abc) - Fourth.',
  ];
  const problems = findPaperProblems(inDetails(...lines), inDetails(...lines), 2026);
  assert.ok(problems.some((p) => p.includes('duplicate arXiv ID 2501.00001')));
  assert.ok(problems.some((p) => p.includes('duplicate DOI 10.1234/abc')));
});
test('rejects unrecognized hosts and implausible years', () => {
  const bad = ['- **Gamma** (2035), Doe et al. [pdf](https://example.com/paper.pdf) - Odd entry.'];
  const problems = findPaperProblems(bad.join('\n'), bad.join('\n'), 2026);
  assert.ok(problems.some((p) => p.includes('unexpected paper host')));
  assert.ok(problems.some((p) => p.includes('implausible year')));
});

test('extracts and rejects malformed arXiv and DOI identifiers', () => {
  assert.equal(arxivId('https://arxiv.org/pdf/2501.12345v2'), '2501.12345');
  assert.equal(arxivId('https://EXPORT.ARXIV.ORG/pdf/2501.12345v2.pdf?download=1#page=2'), '2501.12345');
  assert.equal(arxivId('https://notarxiv.org/abs/2501.12345'), null);
  assert.equal(arxivId('https://arxiv.org/list/2501.12345'), null);
  assert.equal(arxivId('https://aclanthology.org/2025.acl-long.1/'), null);
  assert.equal(doiId('https://doi.org/10.1109/ICASSP.2024.123'), '10.1109/icassp.2024.123');
  assert.equal(doiId('https://dx.doi.org/10.1109/ICASSP.2024.123/?x=1#frag'), '10.1109/icassp.2024.123');
  assert.equal(doiId('https://example.com/10.1234/abc'), null);
  assert.equal(doiId('https://doi.org/10.1234/%E0%A4%A'), null);
});

test('reports malformed DOI URLs without throwing', () => {
  const bad = '- **Gamma** (2026), Doe et al. [pdf](https://doi.org/10.1234/%E0%A4%A) - Malformed DOI.';
  const problems = findPaperProblems(inDetails(bad), inDetails(bad), 2026);
  assert.ok(problems.some((p) => p.includes('malformed DOI URL')));
});

test('normalizes DOI host, path case, query, and fragment for duplicates', () => {
  const lines = [
    '- **Alpha** (2025), Kim et al. [pdf](https://doi.org/10.1109/ICASSP.2024.123) - First.',
    '- **Beta** (2025), Lee et al. [pdf](https://DX.DOI.ORG/10.1109/icassp.2024.123/?x=1#frag) - Second.',
  ];
  const problems = findPaperProblems(inDetails(...lines), inDetails(...lines), 2026);
  assert.ok(problems.some((p) => p.includes('duplicate DOI 10.1109/icassp.2024.123')));
});

test('throws on a malformed paper line', () => {
  assert.throws(() => parsePapers('- **Missing links** (2024) - No pdf.'), /Unparseable/u);
});
