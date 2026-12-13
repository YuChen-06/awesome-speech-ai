# Contributing

## Propose an entry

Add public projects, tools, models, datasets, or papers that serve a specific speech task. Explain in one sentence why it belongs in the chosen section. Search for the name, previous names, and URL first; for papers, check the title and arXiv ID.

Use the upstream project, paper, or release as the main link. Add a second official or near-official source, such as a paper, docs page, model card, or dataset card, in the PR. The license or access terms must be public. News, social posts, and popularity can help you find an entry but do not qualify it. Skip ads, affiliate pages, and commercial-only landing pages; paid hosting is fine if the core has a public release under clear terms.

For regular catalog additions, add a [license audit record](docs/license-audit.md) in the same PR. Check the specific code, weights, data, or access terms; if the sources conflict, record what they say. Do not fill an unknown field with the repository license. Remove the matching record when dropping an entry.

After changing the ledger, run `npm run render:license-summary` and commit [the generated summary](docs/license-summary.md). Do not edit that file by hand.

## Write both entries

```markdown
- [Project Name](https://github.com/owner/repo) - One concrete sentence.
- **Paper Title** (Year), Authors et al. [pdf](link) [code](optional)
```

Keep catalog entries text-only; do not add per-entry star or download badges. Start descriptions with a capital letter in English. Mark archived projects `(archived)`.

Make additions, removals, and moves in both READMEs together. Keep their section order and primary URLs aligned. Discuss a new section in an issue first; then update both headings, the Contents lists for level-two sections, and `zhToCanonical` in [the structure check](scripts/check-readme-structure.mjs).

Paper entries keep the English title, year, authors, and `pdf`/`code` links in both files; only the description is translated. Run `npm run check:papers` after editing a paper list.

## Check the PR

```sh
npm ci
npm run validate
git diff --check
```

List what you actually ran. If a check fails, give the failing command, the first actionable error, and whether it also fails on `main`. Do not weaken the check. Leave out dependencies, caches, logs, local notes, and generated Git hooks.

For the monthly link checks, generated guides, and branch cleanup, see the [maintenance guide](docs/maintenance.md).
