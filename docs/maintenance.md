# Maintaining Awesome Speech AI

See [CONTRIBUTING.md](../CONTRIBUTING.md) for entry rules and local validation.

## Link checks

The [link-check workflow](../.github/workflows/link-check.yml) runs on the first of each month at 07:17 UTC and can be run manually. It is a maintenance report, not a required PR check; it does not edit catalog entries or declare licenses changed.

Before lychee runs, `scripts/build-link-check-targets.mjs` generates a deduplicated list of every `sources` URL in [the license ledger](license-audit.json), with a JSON mapping from each URL to its catalog entry and artifact scope. Lychee scans Markdown files and that generated evidence list, using a cache across monthly runs. Download the `link-check-report` artifact or read the job summary for the report.

`scripts/summarize-link-report.mjs` separates results into dead links, redirects, rate-limited responses, gated/access-limited responses, and unreachable/timeout/server errors. Only confirmed dead responses fail the scheduled run; transient network categories are reported without failing it. Review every failure against the publisher before replacing, archiving, or removing a link. A green report does **not** mean every URL is permanently reachable.

The workflow file is the source of truth for the lychee version, timeouts, and skipped domains. Some hosts are excluded because they rate-limit or block automated crawlers. A 403 or 429 is accepted as a response so it can be classified instead of treated as a dead link.

## Offline Chinese speech

Edit [the options file](offline-chinese-speech.options.json), not the generated guide tables. Keep option IDs stable. Record the exact checkpoint or voice, sources, and whether it was tested locally. Keep code, weights, and voice terms separate; use `unknown` when terms cannot be verified and `not-applicable` when there is no voice.

Run `npm run render:offline-speech` and commit the options file with both Markdown views. Edit hand-written guide prose outside the generated markers.

## License records

Keep release evidence in the [license ledger](license-audit.md), not in duplicate tables. The user-facing [license summary](license-summary.md) is generated from the ledger and the English README:

```sh
npm run render:license-summary
npm run check:license-summary
```

The validation run checks that the generated summary is current.

## Workflows and dependencies

GitHub Actions are pinned to full upstream commit SHAs with version comments. Dependabot checks `github-actions` and `npm` monthly and groups updates; it does not auto-merge. Treat dependency and action updates like any other change: review the upstream release and run the complete validation before merging.

The [quality workflow](../.github/workflows/quality.yml) runs the same [validator](../scripts/validate-maintenance.mjs) as `npm run validate`, writes the validation result to the job summary, and runs on pull requests and pushes to `main`. It uses read-only permissions and does not execute contributor-controlled pull request targets. The validator lists the current checks; this guide does not duplicate them.

## After merging

Use short-lived branches from current `main`. Before deleting a merged branch, check that its tip still matches the merged PR head, the squash commit is on `main`, and the branch is neither protected nor a base for another PR. Leave active and intentionally long-lived branches alone.
