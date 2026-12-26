import { spawnSync } from 'node:child_process';

const checks = [
  {
    label: 'awesome-lint',
    command: process.execPath,
    args: ['node_modules/awesome-lint/cli.js', 'README.md'],
  },
  {
    label: 'README structure',
    command: process.execPath,
    args: ['scripts/check-readme-structure.mjs'],
  },
  {
    label: 'README structure regression tests',
    command: process.execPath,
    args: ['--test', 'scripts/test-readme-structure.mjs'],
  },
  {
    label: 'README entries',
    command: process.execPath,
    args: ['scripts/check-readme-entries.mjs'],
  },
  {
    label: 'README entries regression tests',
    command: process.execPath,
    args: ['--test', 'scripts/test-readme-entries.mjs'],
  },
  {
    label: 'paper index',
    command: process.execPath,
    args: ['scripts/check-papers.mjs'],
  },
  {
    label: 'paper index regression tests',
    command: process.execPath,
    args: ['--test', 'scripts/test-papers.mjs'],
  },
  {
    label: 'offline speech guides',
    command: process.execPath,
    args: ['scripts/sync-offline-chinese-speech.mjs', '--check'],
  },
  {
    label: 'license summary',
    command: process.execPath,
    args: ['scripts/render-license-summary.mjs', '--check'],
  },
  {
    label: 'license summary regression tests',
    command: process.execPath,
    args: ['--test', 'scripts/test-license-summary.mjs'],
  },
  {
    label: 'license audit ledger',
    command: process.execPath,
    args: ['scripts/check-license-audit.mjs'],
  },
  {
    label: 'license audit regression tests',
    command: process.execPath,
    args: ['--test', 'scripts/test-license-audit.mjs'],
  },
  {
    label: 'public boundary',
    command: process.execPath,
    args: ['scripts/check-public-boundary.mjs'],
  },
  {
    label: 'public boundary regression tests',
    command: process.execPath,
    args: ['--test', 'scripts/test-public-boundary.mjs'],
  },
  {
    label: 'link check report regression tests',
    command: process.execPath,
    args: ['--test', 'scripts/test-link-check-report.mjs'],
  },
];

for (const check of checks) {
  console.log(`==> ${check.label}`);
  const result = spawnSync(check.command, check.args, {
    stdio: 'inherit',
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log('Maintenance validation OK.');
