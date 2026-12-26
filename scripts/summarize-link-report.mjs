import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const CATEGORY_ORDER = ['dead', 'redirected', 'rate-limited', 'gated', 'unreachable'];
const CATEGORY_LABELS = {
  dead: 'Dead links (requires upstream review)',
  redirected: 'Redirected links (candidate URL updates)',
  'rate-limited': 'Rate-limited (transient)',
  gated: 'Gated / access-limited (transient or expected)',
  unreachable: 'Unreachable / timeout / server error (transient)',
};

function statusCode(item) {
  const code = item?.status?.code;
  return Number.isInteger(code) ? code : null;
}

function classifyItem(item, finalUrl) {
  const code = statusCode(item);
  const text = `${item?.status?.text ?? ''} ${item?.status?.details ?? ''}`.toLowerCase();
  if (code === 429 || /too many requests|rate.?limit/.test(text)) return 'rate-limited';
  if (code === 401 || code === 403 || /forbidden|unauthorized|login required/.test(text)) {
    return 'gated';
  }
  if (Array.isArray(item?.redirects) || item?.redirects?.redirects?.length) return 'redirected';
  if (code !== null && code >= 400 && code < 500) {
    if (code === 408 || code === 425) return 'unreachable';
    return 'dead';
  }
  if (code !== null && code >= 500) return 'unreachable';
  if (item?.status?.text && /rejected status code/i.test(item.status.text) && code === null) {
    return 'dead';
  }
  if (/timeout|timed out|connection|dns|network|failed to/.test(text) || finalUrl) {
    return 'unreachable';
  }
  return 'unreachable';
}

export function classifyLinkReport(report) {
  const buckets = Object.fromEntries(CATEGORY_ORDER.map((key) => [key, []]));

  for (const entries of Object.values(report.success_map ?? {})) {
    for (const item of entries ?? []) {
      const category = classifyItem(item);
      if (category !== 'unreachable' || item.redirects?.length) {
        buckets[category].push({ url: item.url, status: item.status?.text ?? '' });
      }
    }
  }
  for (const entries of Object.values(report.error_map ?? {})) {
    for (const item of entries ?? []) {
      const category = classifyItem(item);
      buckets[category].push({ url: item.url, status: item.status?.text ?? '' });
    }
  }
  for (const entries of Object.values(report.timeout_map ?? {})) {
    for (const item of entries ?? []) {
      buckets.unreachable.push({ url: item.url, status: item.status?.text ?? 'Timeout' });
    }
  }

  for (const key of CATEGORY_ORDER) {
    const seen = new Set();
    buckets[key] = buckets[key].filter((item) => {
      if (seen.has(item.url)) return false;
      seen.add(item.url);
      return true;
    });
  }
  return buckets;
}

function scopesFor(url, mapping) {
  const scopes = mapping?.targets?.[url];
  if (!scopes?.length) return '';
  const details = scopes.slice(0, 2).map(
    (scope) => `${scope.entry} [${scope.artifact}: ${scope.scope}]`,
  );
  const extra = scopes.length > 2 ? ` +${scopes.length - 2} more` : '';
  return ` — ${details.join('; ')}${extra}`;
}

export function renderLinkReport(buckets, report, mapping) {
  const lines = [
    '# Link check report',
    '',
    `Total URLs: ${report.total ?? 'unknown'}; successful: ${report.successful ?? 'unknown'}; errors: ${report.errors ?? 'unknown'}; timeouts: ${report.timeouts ?? 'unknown'}; cached: ${report.cached ?? 'unknown'}.`,
    '',
    'Transient categories do not fail this scheduled check. Review dead links against upstream before editing.',
    '',
  ];
  for (const key of CATEGORY_ORDER) {
    const items = buckets[key];
    lines.push(`## ${CATEGORY_LABELS[key]} (${items.length})`, '');
    if (items.length === 0) {
      lines.push('None.');
    } else {
      for (const item of items) {
        lines.push(`- ${item.url}${item.status ? ` (${item.status})` : ''}${scopesFor(item.url, mapping)}`);
      }
    }
    lines.push('');
  }
  return `${lines.join('\n')}\n`;
}

export function renderStepSummary(buckets, report, mapping) {
  const lines = [
    '## Link check summary',
    '',
    `Total ${report.total ?? '?'}; successful ${report.successful ?? '?'}; errors ${report.errors ?? '?'}; timeouts ${report.timeouts ?? '?'}; cached ${report.cached ?? '?'}.`,
    '',
    ...CATEGORY_ORDER.map((key) => `- **${key}**: ${buckets[key].length}`),
    '',
  ];
  for (const key of CATEGORY_ORDER) {
    const items = buckets[key];
    if (items.length === 0) continue;
    lines.push(`### ${key} (${items.length})`, '');
    for (const item of items.slice(0, 20)) {
      lines.push(`- ${item.url}${item.status ? ` — ${item.status}` : ''}${scopesFor(item.url, mapping)}`);
    }
    if (items.length > 20) lines.push(`- …and ${items.length - 20} more in the uploaded report.`);
    lines.push('');
  }
  return `${lines.join('\n')}\n`;
}

function optionValue(args, name, fallback) {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
}

async function main() {
  const args = process.argv.slice(2);
  const failOnDead = args.includes('--fail-on-dead');
  const reportPath = optionValue(args, '--report', 'lychee/out.json');
  const mappingPath = optionValue(args, '--mapping', 'lychee/ledger-sources.json');
  const outputPath = optionValue(args, '--output', 'lychee/out.md');

  let report;
  try {
    report = JSON.parse(await readFile(reportPath, 'utf8'));
  } catch (error) {
    console.error(`Could not read Lychee JSON report at ${reportPath}: ${error.message}`);
    process.exit(2);
  }
  let mapping = null;
  try {
    mapping = JSON.parse(await readFile(mappingPath, 'utf8'));
  } catch {
    // The mapping is optional for local runs without generated targets.
  }

  const buckets = classifyLinkReport(report);
  const markdown = renderLinkReport(buckets, report, mapping);
  await writeFile(outputPath, markdown);
  const summary = renderStepSummary(buckets, report, mapping);
  if (process.env.GITHUB_STEP_SUMMARY) {
    const { appendFile } = await import('node:fs/promises');
    await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
  }
  console.log(summary);

  if (failOnDead && buckets.dead.length > 0) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
