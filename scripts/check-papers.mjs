import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const allowedHosts = new Set([
  'arxiv.org',
  'export.arxiv.org',
  'aclanthology.org',
  'openreview.net',
  'proceedings.iclr.cc',
  'proceedings.mlr.press',
  'www.isca-archive.org',
  'doi.org',
  'ieeexplore.ieee.org',
  'dl.acm.org',
  'link.springer.com',
  'www.nature.com',
  'www.microsoft.com',
  'papers.nips.cc',
  'ojs.aaai.org',
]);

const paperPattern = /^- \*\*(.+?)\*\* \((\d{4})\),?\s*(.*?)\s*\[pdf\]\((https?:\/\/[^)]+)\)((?:\s*\[[a-z-]+\]\(https?:\/\/[^)]+\))*) - (.+)$/u;
const venueAuthorPattern = /\b(?:ACL|EMNLP|NAACL|EACL|COLING|TACL|TMLR|JSTSP|IEEE|Interspeech|ICASSP|ICLR|NeurIPS|ICML|AAAI|SLT|SIGDIAL|Findings|Proceedings|Conference|Transactions|Journal)\b/iu;
const secondaryUrlPattern = /https?:\/\/[^)\s]+/gu;

export function normalizeTitle(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/gu, '');
}

export function arxivId(url) {
  const match = url.match(/arxiv\.org\/(?:abs|pdf|html)\/([0-9]{4}\.[0-9]{4,5})/u);
  return match ? match[1] : null;
}

export function doiId(url) {
  const match = url.match(/doi\.org\/(10\.[^\s]+)$/u);
  return match ? decodeURIComponent(match[1]).toLowerCase() : null;
}

export function findAuthorProblems(authors) {
  const problems = [];
  if (!authors || authors.trim() === '') return ['missing authors'];
  if (authors !== authors.trim()) problems.push('leading or trailing whitespace in authors');
  if (/\s{2,}/u.test(authors)) problems.push('repeated whitespace in authors');
  if (/[,\s]$/u.test(authors)) problems.push('trailing punctuation in authors');
  if (/\bet\s+al\b/u.test(authors) && !/(?:^|\s)et al\.$/u.test(authors)) {
    problems.push('malformed "et al." in authors');
  }
  if (/[\u3400-\u9fff]/u.test(authors)) {
    problems.push('Chinese characters in authors (use the same author field in both READMEs)');
  }
  if (venueAuthorPattern.test(authors)) {
    problems.push('venue or publication label in authors');
  }
  return problems;
}
function findPaperDetailsProblems(text, source) {
  const problems = [];
  let depth = 0;
  for (const [index, line] of text.split(/\r?\n/u).entries()) {
    const trimmed = line.trim();
    if (/^<details(?:\s[^>]*)?>$/iu.test(trimmed)) {
      depth += 1;
    } else if (/^<\/details>$/iu.test(trimmed)) {
      depth = Math.max(0, depth - 1);
    }
    if (/^- \*\*/u.test(line) && depth === 0) {
      problems.push(`${source} line ${index + 1}: paper entry is outside a <details> block`);
    }
  }
  return problems;
}
function allPaperUrls(paper) {
  return [paper.pdf, ...[...paper.secondary.matchAll(secondaryUrlPattern)].map((match) => match[0])];
}

export function parsePapers(text) {
  const papers = [];
  for (const line of text.split(/\r?\n/u)) {
    if (!line.startsWith('- **')) continue;
    const match = line.match(paperPattern);
    if (!match) throw new Error(`Unparseable paper entry: ${line.slice(0, 120)}`);
    const [, title, year, authors, pdf, secondary, desc] = match;
    papers.push({
      title,
      year: Number(year),
      authors,
      pdf,
      secondary,
      desc,
      arxiv: arxivId(pdf),
      doi: doiId(pdf),
    });
  }
  return papers;
}

export function findPaperProblems(enText, zhText, currentYear = new Date().getUTCFullYear()) {
  const problems = [
    ...findPaperDetailsProblems(enText, 'README.md'),
    ...findPaperDetailsProblems(zhText, 'README.zh.md'),
  ];
  const en = parsePapers(enText);
  const zh = parsePapers(zhText);

  if (en.length !== zh.length) {
    problems.push(`Paper count differs: README.md=${en.length}, README.zh.md=${zh.length}`);
  }

  for (let index = 0; index < Math.min(en.length, zh.length); index++) {
    const a = en[index];
    const b = zh[index];
    const label = `paper ${index + 1} (${a.title.slice(0, 60)})`;
    if (a.title !== b.title) problems.push(`${label}: title differs in README.zh.md: ${b.title}`);
    if (a.authors !== b.authors) {
      problems.push(`${label}: authors differ in README.zh.md (${JSON.stringify(a.authors)} vs ${JSON.stringify(b.authors)})`);
    }
    if (a.year !== b.year) problems.push(`${label}: year differs (${a.year} vs ${b.year})`);
    if (a.pdf !== b.pdf) problems.push(`${label}: pdf link differs (${a.pdf} vs ${b.pdf})`);
    if (a.secondary !== b.secondary) problems.push(`${label}: secondary links differ (${a.secondary} vs ${b.secondary})`);
  }

  const seenTitles = new Map();
  const seenArxiv = new Map();
  const seenDoi = new Map();
  for (const [index, paper] of en.entries()) {
    const label = `paper ${index + 1} (${paper.title.slice(0, 60)})`;
    const key = normalizeTitle(paper.title);
    assert(key.length > 0, `${label}: empty normalized title`);
    if (seenTitles.has(key)) problems.push(`${label}: duplicate title of paper ${seenTitles.get(key) + 1}`);
    else seenTitles.set(key, index);

    const urls = allPaperUrls(paper);
    for (const url of urls) {
      try {
        new URL(url);
      } catch {
        problems.push(`${label}: invalid paper URL ${url}`);
      }
    }
    for (const id of new Set(urls.map(arxivId).filter(Boolean))) {
      if (seenArxiv.has(id) && seenArxiv.get(id) !== index) {
        problems.push(`${label}: duplicate arXiv ID ${id}`);
      } else {
        seenArxiv.set(id, index);
      }
    }
    for (const id of new Set(urls.map(doiId).filter(Boolean))) {
      if (seenDoi.has(id) && seenDoi.get(id) !== index) {
        problems.push(`${label}: duplicate DOI ${id}`);
      } else {
        seenDoi.set(id, index);
      }
    }

    for (const problem of findAuthorProblems(paper.authors)) {
      problems.push(`${label}: ${problem}`);
    }

    if (!Number.isInteger(paper.year) || paper.year < 1980 || paper.year > currentYear + 1) {
      problems.push(`${label}: implausible year ${paper.year}`);
    }
    let host = null;
    try {
      host = new URL(paper.pdf).hostname.toLowerCase();
    } catch {
      problems.push(`${label}: invalid pdf URL ${paper.pdf}`);
    }
    if (host && !allowedHosts.has(host)) {
      problems.push(`${label}: unexpected paper host ${host}`);
    }
  }

  return problems;
}

async function main() {
  const [enText, zhText] = await Promise.all([
    readFile('README.md', 'utf8'),
    readFile('README.zh.md', 'utf8'),
  ]);
  const problems = findPaperProblems(enText, zhText);
  if (problems.length > 0) {
    console.error(`Paper index problems: ${problems.length}`);
    for (const problem of problems) console.error(`- ${problem}`);
    process.exit(1);
  }
  console.log(`Paper index OK: ${parsePapers(enText).length} papers aligned, unique, and hosted on recognized publishers.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
