import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const files = ['README.md', 'README.zh.md'];
const entryPattern = /^- \[([^\]]+)\]\((https?:\/\/[^)]+)\)/;
const markdownLinkPattern = /\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/gu;

export function normalizeEntryUrl(value) {
  const trimmed = value.trim();
  let url;
  try {
    url = new URL(trimmed);
  } catch {
    return trimmed.toLowerCase();
  }

  url.hash = '';
  if (url.protocol === 'http:' || url.protocol === 'https:') {
    url.protocol = 'https:';
  }
  url.hostname = url.hostname.toLowerCase().replace(/^www\./u, '');
  if (url.hostname === 'hf.co') {
    url.hostname = 'huggingface.co';
  }

  let path = url.pathname.replace(/\/+$/u, '') || '/';
  if (url.hostname === 'github.com') {
    const segments = path.split('/').filter(Boolean);
    if (segments.length >= 1) segments[0] = segments[0].toLowerCase();
    if (segments.length >= 2) {
      segments[1] = segments[1].replace(/\.git$/iu, '').toLowerCase();
    }
    path = `/${segments.join('/')}`;
  } else if (url.hostname === 'huggingface.co') {
    const segments = path.split('/').filter(Boolean);
    const scopeLength = segments[0]?.toLowerCase() === 'datasets' || segments[0]?.toLowerCase() === 'spaces' ? 3 : 2;
    for (let index = 0; index < Math.min(scopeLength, segments.length); index += 1) {
      segments[index] = index === scopeLength - 1
        ? segments[index].replace(/\.git$/iu, '').toLowerCase()
        : segments[index].toLowerCase();
    }
    path = `/${segments.join('/')}`;
  }
  url.pathname = path;
  url.searchParams.sort();
  return url.toString();
}

export function normalizeEntryTitle(value) {
  return value.trim().replace(/\s+/gu, ' ').toLowerCase();
}

function archiveComparableUrl(value) {
  try {
    const url = new URL(normalizeEntryUrl(value));
    url.search = '';
    url.hash = '';
    return url.toString().replace(/\/+$/u, '');
  } catch {
    return value.trim().replace(/\/+$/u, '');
  }
}

function findArchivedUrl(value, archivedUrls) {
  const normalized = normalizeEntryUrl(value);
  if (archivedUrls.has(normalized)) return normalized;
  const comparable = archiveComparableUrl(normalized);
  for (const archived of archivedUrls) {
    const base = archiveComparableUrl(archived);
    if (comparable === base || comparable.startsWith(`${base}/`)) return archived;
  }
  return null;
}

export function findEntryProblems(file, text, archivedUrls) {
  const problems = [];
  const byTitle = new Map();
  const byUrl = new Map();

  for (const [index, line] of text.split(/\r?\n/u).entries()) {
    const lineNumber = index + 1;
    const match = line.match(entryPattern);
    let primaryUrl = null;
    if (match) {
      const title = normalizeEntryTitle(match[1]);
      const url = normalizeEntryUrl(match[2]);
      primaryUrl = url;

      byTitle.set(title, [...(byTitle.get(title) ?? []), lineNumber]);
      byUrl.set(url, [...(byUrl.get(url) ?? []), lineNumber]);

      if (findArchivedUrl(match[2], archivedUrls)) {
        problems.push(`Archived resource is listed again in ${file}:${lineNumber}: ${match[2]}`);
      }
    }

    for (const link of line.matchAll(markdownLinkPattern)) {
      const url = normalizeEntryUrl(link[1]);
      if (primaryUrl && url === primaryUrl) continue;
      if (findArchivedUrl(link[1], archivedUrls)) {
        problems.push(`Archived URL is linked in ${file}:${lineNumber}: ${link[1]}`);
      }
    }
  }

  for (const [title, lines] of [...byTitle.entries()].filter(([, lines]) => lines.length > 1)) {
    problems.push(`Duplicate README title "${title}" in ${file} at lines ${lines.join(', ')}`);
  }
  for (const [url, lines] of [...byUrl.entries()].filter(([, lines]) => lines.length > 1)) {
    problems.push(`Duplicate README url in ${file} at lines ${lines.join(', ')}: ${url}`);
  }

  return problems;
}

export function archivedUrlSet(archivedText) {
  const urls = new Set();
  for (const line of archivedText.split(/\r?\n/u)) {
    const match = line.match(entryPattern);
    if (match) urls.add(normalizeEntryUrl(match[2]));
  }
  return urls;
}

async function main() {
  const archived = await readFile('docs/archived.md', 'utf8');
  const archivedUrls = archivedUrlSet(archived);
  const problems = [];

  for (const file of files) {
    const text = await readFile(file, 'utf8');
    problems.push(...findEntryProblems(file, text, archivedUrls));
  }

  if (problems.length > 0) {
    console.error(problems.join('\n'));
    process.exit(1);
  }

  console.log('README entry uniqueness OK.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
