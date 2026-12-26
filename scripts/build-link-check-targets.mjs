import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function buildLinkCheckTargets(ledger) {
  const targets = new Map();
  let sourceRefs = 0;

  for (const entry of ledger.entries ?? []) {
    for (const artifact of entry.artifacts ?? []) {
      for (const rawUrl of artifact.sources ?? []) {
        const url = String(rawUrl).trim();
        if (!/^https?:\/\//iu.test(url)) {
          throw new Error(`Unsupported evidence URL for ${entry.url}: ${url}`);
        }
        sourceRefs += 1;
        if (!targets.has(url)) targets.set(url, []);
        const scope = {
          entry: entry.url,
          artifact: artifact.kind,
          scope: artifact.scope,
          status: artifact.status,
        };
        const existing = targets.get(url);
        const sameScope = existing.some(
          (item) =>
            item.entry === scope.entry &&
            item.artifact === scope.artifact &&
            item.scope === scope.scope &&
            item.status === scope.status,
        );
        if (!sameScope) existing.push(scope);
      }
    }
  }

  const sortedTargets = [...targets.entries()].sort(([a], [b]) => a.localeCompare(b));
  return {
    generatedFrom: 'docs/license-audit.json',
    sourceRefs,
    uniqueUrls: sortedTargets.length,
    targets: Object.fromEntries(sortedTargets),
  };
}

export function renderTargetsMarkdown(result) {
  const lines = [
    '# License audit evidence links',
    '',
    `Generated from ${result.generatedFrom}: ${result.uniqueUrls} unique URLs from ${result.sourceRefs} artifact source references.`,
    '',
  ];
  for (const url of Object.keys(result.targets)) lines.push(`- <${url}>`);
  return `${lines.join('\n')}\n`;
}

async function main() {
  const ledgerPath = 'docs/license-audit.json';
  const ledger = JSON.parse(await readFile(ledgerPath, 'utf8'));
  const result = buildLinkCheckTargets(ledger);
  await mkdir('lychee', { recursive: true });
  await writeFile('lychee/ledger-sources.md', renderTargetsMarkdown(result));
  await writeFile('lychee/ledger-sources.json', `${JSON.stringify(result, null, 2)}\n`);
  console.log(
    `Link check targets: ${result.uniqueUrls} unique evidence URLs (${result.sourceRefs} references).`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
