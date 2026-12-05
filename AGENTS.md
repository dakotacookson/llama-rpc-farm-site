# AGENTS.md — Llama RPC Farm site

Static marketing/docs site for Llama RPC Farm. No framework, no build step.

## Three-app map

- **Farm** (`../Llama-RPC-Farm`): product source, docs Markdown, Harness, board,
  agents/addons, releases.
- **Companion** (`../llama-farm-chat-companion`): desktop/Android clients and
  their release assets.
- **Site** (this repo): static marketing/docs; no backend, no build step.

When a Farm/companion change is user-facing, update this site and its
`AGENTS.md` too; commit/push separately unless asked otherwise.

## Layout

- `index.html` — marketing page
- `docs.html` / `docs.js` / `docs.css` — docs reader; pulls Markdown from the
  Farm repo `main` at runtime
- `platform.html`, `features.html`, `harness.html`, `quickstart.html`,
  `install.html`, `agents.html`, `companion.html`, `cli.html`, `themes.html`,
  `addons.html`, `agentic.html` — product pages
- `styles.css`, `main.js`, `assets/` — theme, animation, downloads
- `.github/workflows/pages.yml` — production GitHub Pages deploy from `main`
- `.github/workflows/stage-site.yml` — builds `site-stage.zip` artifact from
  `staging`; never deploys Pages
- `.github/workflows/promote-staging.yml` — manual staging→main promotion

## Rules

- Cover the Harness current surface honestly: multi-board Kanban, agent roles
  from `agents/team/`, private custom agents, per-key agent gating, automations,
  companion framing, and addon serving. Do not advertise removed roles/pages.
- Board/agent docs are sourced from Farm Markdown where possible; fix the Farm
  source instead of duplicating divergent text here.
- Keep downloads resolving from the latest production Farm release; stage and
  `main-latest` pointer releases are ignored.
- Do not deploy `staging` to Pages; GitHub Pages has one production site per
  repo. Test the `site-stage` artifact locally.
- Update license/footer copy with the Farm license (AGPL-3.0).
- Docs content comes from the Farm repo; update Farm Markdown rather than
  duplicating docs here.
- Before promotion: verify `stage-site` artifact, then run Promote staging.
- Local smoke: `python3 -m http.server 8080`, then check every nav page loads,
  docs render, and no dead links. `agentic.html`, `harness.html`, `agents.html`,
  `companion.html`, and `addons.html` must reflect the current Farm roles and
  release rules.
