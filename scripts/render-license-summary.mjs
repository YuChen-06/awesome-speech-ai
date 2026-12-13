import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const outputPath = 'docs/license-summary.md';
export function escapeCell(value) {
  return String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
}

export function formatArtifact(artifact) {
  if (artifact.status === 'not-reviewed') return 'Not reviewed';
  if (artifact.status === 'unclear') return 'Unclear';
  if (artifact.status === 'explicit-unknown') return 'Unknown upstream';
  const terms = artifact.terms ? escapeCell(artifact.terms) : 'Unclear';
  return artifact.status === 'restricted' ? `${terms} †` : terms;
}

export function summarize(entries, ledger) {
  const rows = [];
  const byUrl = new Map(ledger.entries.map((entry) => [entry.url, entry]));
  let evidenced = 0;

  for (const { title, url } of entries) {
    const record = byUrl.get(url);
    assert(record, `Missing ledger record for ${url}`);
    const renderKind = (artifacts) => {
      assert(artifacts.length > 0, `Missing artifact record for ${url}`);
      if (artifacts.length === 1) return formatArtifact(artifacts[0]);
      return artifacts.map((artifact) => `${escapeCell(artifact.scope)}: ${formatArtifact(artifact)}`).join('; ');
    };
    const cells = ['code', 'weights', 'data'].map((kind) =>
      renderKind(record.artifacts.filter((artifact) => artifact.kind === kind)),
    );
    const accessArtifacts = record.artifacts.filter((artifact) => artifact.kind === 'access');
    const access = accessArtifacts.length > 0 ? renderKind(accessArtifacts) : '—';
    for (const artifact of record.artifacts) {
      if (artifact.status !== 'not-reviewed') evidenced++;
    }
    rows.push({
      title,
      url,
      code: cells[0],
      weights: cells[1],
      data: cells[2],
      access,
    });
  }

  return { rows, evidenced };
}

export function renderSummary(entries, ledger) {
  const { rows, evidenced } = summarize(entries, ledger);
  const header = [
    '# License summary / 许可摘要',
    '',
    'Generated from `README.md` and `docs/license-audit.json`. Do not edit by hand; run `npm run render:license-summary`.',
    '',
    `The catalog has **${rows.length} entries**, with **${evidenced}** artifact statements backed by upstream evidence. A recorded term is not legal clearance: read the [audit method](license-audit.md) and the evidence in [license-audit.json](license-audit.json) before use or redistribution.`,
    '',
    'Cells show the recorded terms. `†` marks terms with notable use, access, or distribution conditions (the ledger status `restricted`); read the ledger record before use. `Unclear` means sources conflict or do not settle the terms. `Unknown upstream` means the publisher says the terms are unknown. `Not reviewed` means this audit has not checked that artifact; it does not mean unrestricted. A download gate is an access condition, not a license.',
    '',
    '| Entry | Code | Weights | Data | Access |',
    '| --- | --- | --- | --- | --- |',
  ];
  const body = rows.map((row) => `| [${escapeCell(row.title)}](${row.url}) | ${row.code} | ${row.weights} | ${row.data} | ${row.access} |`);
  return `${[...header, ...body].join('\n')}\n`;
}

export function parseCatalog(readme) {
  const entries = [];
  for (const line of readme.split(/\r?\n/u)) {
    const match = line.match(/^- \[([^\]]+)\]\((https?:\/\/[^)]+)\)/u);
    if (match) entries.push({ title: match[1], url: match[2] });
  }
  return entries;
}

async function main() {
  const check = process.argv.includes('--check');
  const [readme, ledgerText, existing] = await Promise.all([
    readFile('README.md', 'utf8'),
    readFile('docs/license-audit.json', 'utf8'),
    readFile(outputPath, 'utf8').catch(() => null),
  ]);
  const rendered = renderSummary(parseCatalog(readme), JSON.parse(ledgerText));

  if (check) {
    if (existing !== rendered) {
      console.error(`${outputPath} is stale. Run: npm run render:license-summary`);
      process.exit(1);
    }
    console.log(`License summary OK: ${parseCatalog(readme).length} entries match the ledger.`);
    return;
  }

  await writeFile(outputPath, rendered);
  console.log(`Wrote ${outputPath}: ${parseCatalog(readme).length} entries.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
