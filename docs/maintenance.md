# Maintaining Awesome Speech AI

See [CONTRIBUTING.md](../CONTRIBUTING.md) for entry rules and local validation.

## Link checks

The [link-check workflow](../.github/workflows/link-check.yml) runs on the first of each month at 07:17 UTC and can be run manually. Download the `link-check-report` artifact from the run to see what needs attention. The workflow does not block PRs.

The workflow file is the source of truth for the lychee version, timeouts, and skipped domains. Some hosts are skipped; a 403 or 429 is accepted to avoid breaking on access limits. A green run does **not** mean all links were reachable. Check reported failures against the publisher before replacing or removing a link.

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

## After merging

Use short-lived branches from current `main`. Before deleting a merged branch, check that its tip still matches the merged PR head, the squash commit is on `main`, and the branch is neither protected nor a base for another PR. Leave active and intentionally long-lived branches alone.

The [quality workflow](../.github/workflows/quality.yml) uses the same [validator](../scripts/validate-maintenance.mjs) as `npm run validate`. The validator lists the current checks; this guide does not duplicate them.
