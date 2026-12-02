# Maintenance Guide

Internal reference for maintainers of Awesome Speech AI. Contributor rules (entry format, bilingual sync, hygiene) live in [CONTRIBUTING.md](../CONTRIBUTING.md).

## Link Check Strategy

### Tool

[lychee](https://github.com/lycheeverse/lychee) v0.18.1, run via the [lychee-action](https://github.com/lycheeverse/lychee-action) GitHub Action.

### Schedule

- **Monthly** on the 1st at 07:17 UTC (`cron: "17 7 1 * *"`).
- Also triggerable manually via `workflow_dispatch`.
- The job uses `continue-on-error: true` and `fail: true` -- broken links turn the run red, but it never blocks other workflows.

### Configuration

Flags passed to lychee (in `.github/workflows/link-check.yml`):

| Flag | Value | Purpose |
| ------ | ------- | --------- |
| `--max-retries` | 3 | Retry transient failures |
| `--max-concurrency` | 4 | Avoid hammering hosts |
| `--timeout` | 30 | Per-request timeout (seconds) |
| `--accept` | 200,204,301,302,403,429 | Treat redirects and rate-limit responses as valid |
| `--exclude-mail` | -- | Skip `mailto:` links |

### Allowlist (`--exclude`)

Domains excluded from checks because they rate-limit or block CI:

```text
shields.io, img.shields.io, arxiv.org, doi.org, scholar.google.com, ieeexplore.ieee.org, openreview.net
```

To add a new exclusion, edit the `--exclude` regex in the lychee `args` in `.github/workflows/link-check.yml`.

### Reports

Every run uploads a `link-check-report` artifact (retained 30 days). Review it to identify broken links that need fixing.

## Offline Chinese speech guide

Edit [the options file](offline-chinese-speech.options.json) when changing a recommendation. Keep each existing ID stable and update both language descriptions. Record the exact checkpoint, its project and artifact links, the language focus, offline workflow, and what was actually checked. Code, weight and voice terms are separate: use `unknown` with a null identifier when the terms cannot be verified and `not-applicable` only when no voice is involved. A publisher tag is not independent legal verification. An upstream review is not a local model test.

Run `npm run render:offline-speech` and commit the options file together with both regenerated Markdown views. Edit ordinary guide prose outside the generated markers; do not edit generated rows by hand. `npm run check:offline-speech` checks both generated blocks and confirms each project's existing link appears in both catalogs.

## License labels in the task guide

The [English](catalog-guide.md) and [Chinese](catalog-guide.zh.md) guides label code, weights, and data separately. Use an SPDX identifier only when upstream terms match it. Link to the exact license or artifact card. Record custom terms as custom rather than guessing an identifier, and state any download gate separately. Leave unverified fields unlabeled. Update both guides together and leave the catalog's own license unchanged.

## Branch lifecycle

- Start short-lived changes from current `main` and open a PR. Use a descriptive `docs/`, `curation/`, or `chore/` branch name.
- After CI and squash merge, confirm the remote branch tip matches the merged PR head and the merge commit is on `main`. The squash merge preserves the change but not the original branch ancestry.
- Remove a merged branch only if its tip still matches and it is not a protected branch or the base of another PR. Leave active, unmatched, or intentionally long-lived branches alone. Never delete `main`.

## CI/CD Pipeline

### `quality` (on every push and PR)

Runs `node scripts/validate-maintenance.mjs`, which chains five public checks:

1. **awesome-lint** -- enforces awesome-list formatting rules on `README.md`.
2. **README structure** -- verifies `README.md` and `README.zh.md` have identical heading hierarchies and normalized curated-entry URL order (via canonical mapping).
3. **README entries** -- checks for duplicate entries across sections.
4. **Offline speech guides** -- checks the structured options against both catalogs and regenerates the comparison blocks in memory to check for drift.
5. **Public boundary** -- rejects private maintenance paths in tracked or staged files, including local-only tooling and reports.

All five must pass for the workflow to succeed.

### `link-check` (monthly + manual)

Non-blocking link validation (see above). A red run means broken links to fix; it never blocks merges.
