# Repository agent notes

Stable rules for automated or AI-assisted contributions to Awesome Speech AI. Read `CONTRIBUTING.md` for submission standards and `docs/maintenance.md` for maintainer workflows.

## Validation

Run after changes:

```sh
npm ci
npm run validate
git diff --check
```

After editing `docs/license-audit.json`, also run:

```sh
npm run render:license-summary
npm run validate
```

## Content rules

- Edit both `README.md` and `README.zh.md` with matching sections, primary URLs, and entry order. Papers keep the English title, year, authors, citation links, and publication status in both files; translate descriptions only.
- Verify facts and licenses against official upstream sources (repository, release, paper, model/dataset card). Never invent versions, authors, licenses, metrics, or deployment results.
- Record code, weights, data, voice packs, and access restrictions separately in `docs/license-audit.json`. Do not infer one artifact's license from another. Unknown terms stay unknown.
- Check aliases, previous names, paper titles/IDs, and archived entries before adding a duplicate. External awesome lists are discovery inputs, not evidence.

## Boundaries

- Do not weaken or bypass validation, workflow checks, or public-boundary checks.
- Do not commit `.references/`, caches, logs, local workspaces, scratch data, or secrets. Keep local reference clones and audit notes outside tracked files.
- Do not push to `main`, force-push, rewrite history, delete remote work, publish releases, or change repository settings without maintainer authorization.
- Follow the PR template: disclose author/project/commercial affiliation and describe what was actually tested. AI-assisted changes require human review against upstream evidence.
