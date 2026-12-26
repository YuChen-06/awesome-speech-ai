import assert from 'node:assert/strict';
import test from 'node:test';
import { buildLinkCheckTargets, renderTargetsMarkdown } from './build-link-check-targets.mjs';
import { classifyLinkReport, renderLinkReport } from './summarize-link-report.mjs';

test('deduplicates ledger evidence URLs and preserves entry/artifact scopes', () => {
  const result = buildLinkCheckTargets({
    entries: [
      {
        url: 'https://example-ai.dev/model-a',
        artifacts: [
          {
            kind: 'code',
            scope: 'Repository code',
            status: 'declared',
            sources: ['https://example-ai.dev/LICENSE', 'https://example-ai.dev/LICENSE'],
          },
          {
            kind: 'weights',
            scope: 'Checkpoint weights',
            status: 'declared',
            sources: ['https://example-ai.dev/LICENSE'],
          },
        ],
      },
      {
        url: 'https://example-ai.dev/model-b',
        artifacts: [
          { kind: 'data', scope: 'Evaluation data', status: 'unclear', sources: ['https://example-ai.dev/data'] },
        ],
      },
    ],
  });

  assert.equal(result.sourceRefs, 4);
  assert.equal(result.uniqueUrls, 2);
  assert.deepEqual(result.targets['https://example-ai.dev/LICENSE'], [
    {
      entry: 'https://example-ai.dev/model-a',
      artifact: 'code',
      scope: 'Repository code',
      status: 'declared',
    },
    {
      entry: 'https://example-ai.dev/model-a',
      artifact: 'weights',
      scope: 'Checkpoint weights',
      status: 'declared',
    },
  ]);
  const markdown = renderTargetsMarkdown(result);
  assert.equal(markdown.match(/https:\/\/example-ai\.dev\/LICENSE/g)?.length, 1);
});

test('classifies dead, redirected, rate-limited, gated, and unreachable links', () => {
  const buckets = classifyLinkReport({
    success_map: {
      'README.md': [
        { url: 'https://ok.example/', status: { code: 200, text: '200 OK' } },
        { url: 'https://moved.example/', status: { code: 200, text: '200 OK' }, redirects: { redirects: [{}] } },
        { url: 'https://limited.example/', status: { code: 429, text: '429 Too Many Requests' } },
        { url: 'https://gated.example/', status: { code: 403, text: '403 Forbidden' } },
      ],
    },
    error_map: {
      'README.md': [
        { url: 'https://gone.example/', status: { code: 404, text: 'Rejected status code: 404 Not Found' } },
        { url: 'https://broken.example/', status: { code: 500, text: 'Rejected status code: 500' } },
      ],
    },
    timeout_map: {
      'README.md': [{ url: 'https://slow.example/', status: { text: 'Timeout' } }],
    },
  });

  assert.deepEqual(
    buckets.dead.map((item) => item.url),
    ['https://gone.example/'],
  );
  assert.deepEqual(
    buckets.redirected.map((item) => item.url),
    ['https://moved.example/'],
  );
  assert.deepEqual(
    buckets['rate-limited'].map((item) => item.url),
    ['https://limited.example/'],
  );
  assert.deepEqual(
    buckets.gated.map((item) => item.url),
    ['https://gated.example/'],
  );
  assert.deepEqual(
    buckets.unreachable.map((item) => item.url),
    ['https://broken.example/', 'https://slow.example/'],
  );
});

test('report includes scope context for evidence links', () => {
  const buckets = {
    dead: [{ url: 'https://example-ai.dev/LICENSE', status: '404 Not Found' }],
    redirected: [],
    'rate-limited': [],
    gated: [],
    unreachable: [],
  };
  const report = renderLinkReport(buckets, { total: 1, successful: 0, errors: 1, timeouts: 0 }, {
    targets: {
      'https://example-ai.dev/LICENSE': [
        { entry: 'https://example-ai.dev/model-a', artifact: 'code', scope: 'Repository code' },
      ],
    },
  });
  assert.match(report, /\(404 Not Found\)/);
  assert.match(report, /https:\/\/example-ai\.dev\/model-a \[code: Repository code\]/);
});
