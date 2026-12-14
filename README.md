# borabo-jp.github.io

Portfolio site for John Patrick Borabo, Data & Automations Lead.

Built on the BrewedOps V2 portfolio template (https://github.com/brewed-ops/portfoliov2-template),
used under its PolyForm Noncommercial licence plus the additional permission for the owner's own
portfolio. See `LICENSE`. Fonts and npm packages keep their own licences.

## Run it

```bash
npm install
npm run dev        # http://localhost:5190
npm run build      # typecheck + production build to dist/
npm run preview    # http://localhost:5191
npm run lint
npm run check:content   # no client names or placeholders in source or dist/
```

Section checks: `npm run check:home|sidebar|work-sheet|services|about|contact|chaos|career`
(they drive a running dev or preview server with Playwright; set `BASE=http://localhost:5190`).

## A note on the case studies

Every case study describes the owner's own shipped tooling, scrubbed of client and vendor
identifiers before publication. No client data, client name, or vendor name appears anywhere in this
repository. `npm run check:content` enforces it.
