# Llama RPC Farm — project site

The static marketing site for [Llama RPC Farm](https://github.com/dakotacookson/Llama-RPC-Farm).

- No backend, no build step, no framework.
- Covers the agentic layer: prompt library, LSP coding, groups/app/catalog gates,
  sub-agents, cron/event/heartbeat automations, notifications, and companion
  connection/update flows.
- Multi-page static site (`index.html`, `platform.html`, `features.html`, `harness.html`, `quickstart.html`, `install.html`, `agents.html`, `companion.html`, `cli.html`, `themes.html`, `addons.html`) sharing `styles.css` and `main.js`.
- Animated dot-matrix backdrop, responsive layout, theme studio, farm + peer-agent downloads (Linux x64/arm64 incl. Raspberry Pi), one-command quickstart + Docker, Harness/Open Terminal/addon coverage, and the expanded `farmctl` showcase.
- Downloads resolve from the latest GitHub release at runtime and refresh every 10 minutes; the `main-latest` pointer release is ignored so asset-less releases never win.
- Farm and agent one-line installers support Linux/macOS and Windows PowerShell.
- `docs.html` pulls Markdown directly from the main branch and renders it in the site’s own reading layout.
- Hosted with GitHub Pages from the repository root.

## Local preview

```bash
python3 -m http.server 8080
```

Open <http://127.0.0.1:8080>.

## Deploy

Every push to `main` deploys through `.github/workflows/pages.yml`.
For a fork, enable **Settings → Pages → Source: GitHub Actions**.

## Harness UX and reliability

- The Harness assistant can be named per user; the name is injected into the
  dynamic system prompt so it introduces itself correctly.
- A comprehensive, access-aware **Help & docs** modal (`?`) covers every tab,
  including the terminal UI and troubleshooting.
- The **User** page copies an API key, gateway URL, or both via a segmented
  switcher with adaptive copy.
- **Settings → Theme → Motion** toggles the animated background (calm mode) and
  remembers the choice per device; it also honors `prefers-reduced-motion`.
- Live sync reconnects automatically on both web and TUI. Interrupted model
  replies are detected (missing terminal frame), saved server-side when they
  finish, and offered as Retry in the web Harness or `/retry` in the TUI, backed
  by a local outbox.
- Download jobs have a real **Retry** endpoint that re-plans the bundle and
  resumes only the missing files.
- Long chats compact with a model-written **rolling summary** (or opt-in plain
  truncation) instead of silently dropping old turns.
- Sub-agents can coordinate live through a run-scoped **message bus**; a final
  **code-reviewer agent** reviews any card that changed files and lands it on a
  PASS verdict, or blocks it with findings on a FAIL.
- **Cloud Harnesses**: run a chat on an external ACP agent — Claude Code,
  Codex, Cursor, Kiro, GitHub Copilot, Antigravity, or OpenCode — hosted on a
  connected machine. Each active harness is its own provider in the model
  picker and advertises its own model list dynamically. The farm brokers the
  session and streams it into the same transcript, injects Skills, selected MCP
  upstreams, farm tools, and chat history, and uses the normal approval modal.
  Harnesses are gated per access key; an offline host fails over to another
  configured host, then refuses explicitly if none is usable.

## Companion downloads and behavior

- Companion releases are rolling immutable tags plus `main-latest`, with
  Android APK and desktop installers for Linux x64/arm64, macOS, and Windows.
- Desktop companions use a persistent WebSocket harness with HTTP fallback;
  Android remains a WebView companion without a native shell harness.
- Companion workspace defaults to the user home and can be changed from the
  companion menu while connected.
- Farm-managed OpenCode-style plugins work without installing OpenCode; the
  companion supplies compatibility shims and installs plugin deps locally.
- Companion-created `artifacts/` files appear in the Harness Artifacts tab
  alongside Open Terminal artifacts.
- Pairing uses a one-time HTTPS QR/deep link carrying the TLS fingerprint;
  login-only setup trusts a self-signed farm on first use and pins it.
- The companion shares auth with the LRF TUI, and the Update button refreshes
  the bundled TUI on the next app start.
- Provider presets cover Ollama Cloud, OpenRouter, OpenAI, DeepSeek, Qwen,
  Gemini, OpenCode, and Anthropic via a farm-managed bridge.

## License

AGPL-3.0. See [LICENSE](LICENSE).

## Staging

Push to `staging` builds a downloadable `site-stage.zip` artifact in the
**Stage site** workflow. It does not deploy to GitHub Pages. Promote staging to
main only after testing the artifact locally.
