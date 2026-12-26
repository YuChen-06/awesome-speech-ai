import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const privatePathPattern = /^(?:\.(?:codex|playwright-mcp|claude|references|opencode|cache|scratch|tmp|lycheecache)(?:\/|$)|RULES\.md$|lychee(?:\/|[-.])|(?:.*\/)?(?:\.DS_Store|Thumbs\.db|Desktop\.ini|[^/]+\.(?:log|tmp|temp|swp|swo))$)/iu;

export function isPrivateMaintenancePath(path) {
  return privatePathPattern.test(path);
}

export function findPublicBoundaryProblems(paths) {
  return [...new Set(paths.filter((path) => isPrivateMaintenancePath(path)))];
}

function gitLines(args) {
  return execFileSync('git', args, { encoding: 'utf8' })
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

async function main() {
  const tracked = gitLines(['ls-files']);
  const staged = gitLines(['diff', '--cached', '--name-only', '--diff-filter=ACDMRTUXB']);
  const leaked = findPublicBoundaryProblems([...tracked, ...staged]);

  if (leaked.length > 0) {
    console.error('Private maintenance path is tracked or staged:');
    for (const path of leaked) console.error(`- ${path}`);
    process.exit(1);
  }

  console.log('Public boundary OK: no private maintenance path is tracked or staged.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
