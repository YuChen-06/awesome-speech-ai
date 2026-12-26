# Contributing

## Choose a change type

- **Add resource:** a public project, tool, model, or dataset that serves a specific speech task. Include one concrete sentence explaining what it adds over existing entries.
- **Add paper:** a research paper with a stable identifier (arXiv ID or DOI). Use the official title, authors, year, and publication status; distinguish preprints from accepted or published versions.
- **Update or correct:** fix a description, category, link, version, author, or license/access record. Cite what changed upstream.
- **Archive or remove:** flag a dead, superseded, or archived project, or remove an entry that no longer meets the inclusion criteria. Do not delete history silently; explain the reason and replacement if one exists.
- **Maintenance or CI:** improve scripts, tests, documentation, workflows, or contribution automation. Keep validation deterministic and do not weaken an existing check to make a change pass.

## Evidence and scope

Use the upstream project, paper, or official release as the main link. Add a second independent official or near-official source, such as a paper, documentation page, model card, or dataset card. Public reachability and clear license or access terms are required. News, social posts, and popularity alone do not qualify an entry.

Search for the name, aliases, previous names, and URL first; for papers, check the title and identifiers. Skip duplicate forks, commercial-only landing pages, advertisements, and affiliate links. Paid hosting is acceptable when the core has a public release under verifiable terms.

For catalog changes, update the [license audit record](docs/license-audit.md) in the same PR. Record the exact artifact scope and evidence for code, model weights, data, voice packs, or gated access; do not apply a repository license to weights or datasets automatically. If terms are unclear or access is restricted, say so instead of guessing. Remove the matching ledger record when removing an entry.

After changing the ledger, run `npm run render:license-summary` and commit [the generated summary](docs/license-summary.md). Do not edit that file by hand.

## Affiliation and AI assistance

Disclose any author, maintainer, employer, or commercial relationship with an entry you propose. Disclosure does not disqualify a submission, but its inclusion and description still must meet the same evidence standard. AI-assisted contributions are welcome when a human has checked every claim and link; unreviewed, fabricated, duplicated, or promotional bulk submissions will be closed.

For regular external catalog PRs, prefer one project or one tightly related group of entries per PR. Maintainers may use themed batch PRs for larger reviewed additions; there is no mechanical one-entry limit.

## Write both entries

```markdown
- [Project Name](https://github.com/owner/repo) - One concrete sentence.
- **Paper Title** (Year), Authors et al. [pdf](link) [code](optional)
```

Keep catalog entries text-only; do not add per-entry star or download badges. Start descriptions with a capital letter in English and avoid promotional claims. Mark archived projects `(archived)`.

Make additions, removals, and moves in both READMEs together. Keep their section order and primary URLs aligned. Discuss a new section in an issue first; then update both headings, the Contents lists for level-two sections, and `zhToCanonical` in [the structure check](scripts/check-readme-structure.mjs).

Paper entries keep the English title, year, authors, and `pdf`/`code` links in both files; only the description is translated. Keep every paper entry inside its section's `<details>` block, in the same order in both READMEs. Run `npm run check:papers` after editing a paper list.

## Check the PR

```sh
npm ci
npm run validate
git diff --check
```

In the PR description, state the change type, section(s), canonical upstream and secondary sources, exact version and license/access scope, commands actually run, and the result or first actionable failure. If a check fails, say whether it also fails on `main`. Do not weaken the check. Leave out dependencies, caches, logs, local notes, and generated Git hooks.

For workflow details, link checks, generated guides, and branch cleanup, see the [maintenance guide](docs/maintenance.md).
