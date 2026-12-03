# AGENTS.md — Llama RPC Farm site

Static marketing/docs site for Llama RPC Farm. No framework, no build step.

## Layout

- `index.html` — marketing page
- `docs.html` / `docs.js` / `docs.css` — docs reader; pulls Markdown from the
  Farm repo `main` at runtime
- `styles.css`, `main.js`, `assets/` — theme, animation, downloads
- `.github/workflows/pages.yml` — production GitHub Pages deploy from `main`
- `.github/workflows/stage-site.yml` — builds `site-stage.zip` artifact from
  `staging`; never deploys Pages
- `.github/workflows/promote-staging.yml` — manual staging→main promotion

## Rules

- Keep downloads resolving from the latest production Farm release; stage and
  `main-latest` pointer releases are ignored.
- Do not deploy `staging` to Pages; GitHub Pages has one production site per
  repo. Test the `site-stage` artifact locally.
- Update license/footer copy with the Farm license (AGPL-3.0).
- Docs content comes from the Farm repo; update Farm Markdown rather than
  duplicating docs here.
- Before promotion: verify `stage-site` artifact, then run Promote staging.
