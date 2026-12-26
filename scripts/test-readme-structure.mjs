import assert from 'node:assert/strict';
import test from 'node:test';
import { checkContents, findStructureProblems } from './check-readme-structure.mjs';

const readme = (overrides = {}) => `## Contents
- [TTS](#tts)
- [ASR](#asr)
- [Papers](#papers)

## TTS
### TTS > Foundation Models
- [A](https://example.com/a) - First resource.

## ASR
### ASR > Foundation Models
- [B](https://example.com/b) - Second resource.

## Papers
### Papers > TTS
- **Alpha** (2025), Kim et al. [pdf](https://arxiv.org/abs/2501.00001) - First paper.

### Papers > ASR
- **Beta** (2025), Lee et al. [pdf](https://arxiv.org/abs/2501.00002) - Second paper.

## Contributing
See the guide.

## Footnotes
See the archive.
`;

test('aligned bilingual structure passes with omitted Contributing and Footnotes', () => {
  const result = findStructureProblems(readme(), readme());
  assert.deepEqual(result.problems, []);
  assert.equal(result.headings.length, 10);
  assert.equal(result.entries.length, 4);
});

test('detects a resource moved to another category in one README', () => {
  const moved = readme().replace(
    '## TTS\n### TTS > Foundation Models\n- [A](https://example.com/a) - First resource.\n\n## ASR\n### ASR > Foundation Models\n- [B](https://example.com/b) - Second resource.',
    '## TTS\n### TTS > Foundation Models\n\n## ASR\n### ASR > Foundation Models\n- [A](https://example.com/a) - First resource.\n- [B](https://example.com/b) - Second resource.',
  );
  const { problems } = findStructureProblems(readme(), moved);
  assert.ok(problems.some((problem) => problem.includes('resource 1 (https://example.com/a)') && problem.includes('section differs')));
});

test('detects a paper moved to another Papers subsection', () => {
  const moved = readme().replace(
    '### Papers > TTS\n- **Alpha** (2025), Kim et al. [pdf](https://arxiv.org/abs/2501.00001) - First paper.\n\n### Papers > ASR\n- **Beta** (2025), Lee et al. [pdf](https://arxiv.org/abs/2501.00002) - Second paper.',
    '### Papers > TTS\n- **Beta** (2025), Lee et al. [pdf](https://arxiv.org/abs/2501.00002) - Second paper.\n\n### Papers > ASR\n- **Alpha** (2025), Kim et al. [pdf](https://arxiv.org/abs/2501.00001) - First paper.',
  );
  const { problems } = findStructureProblems(readme(), moved);
  assert.ok(problems.some((problem) => problem.includes('paper 1') && problem.includes('section differs')));
});

test('rejects a paper outside Papers and a resource under Papers', () => {
  const misplaced = readme()
    .replace('### TTS > Foundation Models\n- [A](https://example.com/a) - First resource.', '### TTS > Foundation Models\n- **Gamma** (2025), Park et al. [pdf](https://arxiv.org/abs/2501.00003) - Out of place.')
    .replace('### Papers > TTS\n- **Alpha** (2025), Kim et al. [pdf](https://arxiv.org/abs/2501.00001) - First paper.', '### Papers > TTS\n- [Resource](https://example.com/c) - Out of place.');
  const { problems } = findStructureProblems(misplaced, misplaced);
  assert.ok(problems.some((problem) => problem.includes('paper entry is outside Papers')));
  assert.ok(problems.some((problem) => problem.includes('resource entry is in an invalid section')));
});

test('Contents must cover all displayed categories but may omit Contributing and Footnotes', () => {
  const missing = readme().replace('- [ASR](#asr)\n', '');
  const problems = checkContents(missing);
  assert.ok(problems.some((problem) => problem.includes('Contents is missing section "#asr"')));
  assert.deepEqual(checkContents(readme()), []);
});

test('Contents rejects unknown and duplicate anchors', () => {
  const bad = readme().replace('- [ASR](#asr)', '- [ASR](#missing)\n- [TTS again](#tts)');
  const problems = checkContents(bad);
  assert.ok(problems.some((problem) => problem.includes('does not match a level-two heading')));
  assert.ok(problems.some((problem) => problem.includes('listed more than once')));
});
