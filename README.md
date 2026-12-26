# RadTome // Official GitHub Pages Organization Portal

Source repository for the official RadTome GitHub Pages organization portal, hosted live at **[https://radtome.github.io/](https://radtome.github.io/)**.

RadTome builds the SaaS factory of the future: high-utility developer tools, open-source CI/CD safety engines, verified browser extensions, cloud SaaS platforms, and zero-asset browser games.

- **Official Web Forge:** [radtome.com](https://radtome.com)
- **Architectural Codex (11 Articles):** [radtome.com/articles](https://radtome.com/articles)
- **Browser Arcade (5 Cabinets):** [radtome.com/game](https://radtome.com/game)
- **About & Leadership:** [radtome.com/about](https://radtome.com/about)
- **Organization Profile:** [github.com/RadTome](https://github.com/RadTome)
- **Contact:** [contact@radtome.com](mailto:contact@radtome.com)

---

## Shipped Production Systems

| System | Version | Status | Summary | Links |
| --- | --- | --- | --- | --- |
| **LockLint** | `v1.0.3` | GitHub Marketplace (MIT) | Open-source lock-aware static analyzer & safe SQL rewriter for Postgres 9-18 migrations. 34 rules (`MS001`-`MS034`), zero-dependency Node 24 Action (SARIF, annotations, sticky PR comments), npm CLI, Editor LSP, and 100% client-side playground. | [Marketplace](https://github.com/marketplace/actions/locklint-postgres-migration-safety) · [Playground](https://radtome.github.io/LockLint/analyzer) · [Repo](https://github.com/RadTome/LockLint) · [npm](https://www.npmjs.com/package/locklint) |
| **QuickSnipe** | `v1.4.0` | Chrome Web Store (MV3) | Multimodal Vision Snipe & AI Listing Studio for Etsy, eBay, Amazon, Walmart, and Grailed sellers. Live Photo-to-Listing inference, mobile QR photo sync bridge, competitor sales velocity, and multi-LLM fallback routing. | [Chrome Web Store](https://chromewebstore.google.com/detail/quicksnipe-ai-listing-res/aignalgmmlmnmofabamcdngdopabgkaa) · [Support](https://github.com/RadTome/QuickSnipe-support) |
| **OrgSets.com** | `v1.0.0` | Production SaaS | Hierarchical multi-tenant platform supporting nested headquarters/chapters trees, democratic elections, compliance vaults, pulse alerts, and automated Stripe Connect ledger auditing. Powered by Java 25, Spring Boot 4.1 GraalVM Native, React 19, and MongoDB. | [OrgSets.com](https://orgsets.com) |
| **MCP Codex** | `v2026.1` | Live Directory | Curated Model Context Protocol (MCP) server directory and integration blueprints connecting Claude, OpenAI Codex, and agentic LLMs to PostgreSQL, MySQL, Stripe, Sentry, Cloudflare, and enterprise APIs. | [MCP-Codex.com](https://mcp-codex.com) · [Support](https://github.com/RadTome/mcp-codex-support) |
| **PrettyPrint** | `v1.0.0` | Live Utility | Zero-telemetry, 100% local-first developer formatter and syntax highlighter for complex JSON and recursive XML payloads. Zero bytes leave the browser. | [PrettyPrint](https://prettyprint.radtome.com) |

---

## RadTome Browser Arcade

Five zero-asset HTML5 Canvas games with procedural Web Audio API soundtracks and SFX, live at **[radtome.com/game](https://radtome.com/game)**:

- **Deadhead Ants** — Multi-agent swarm simulation with pheromone stigmergy, two-layer surface/nest excavation, and six procedural Grateful Dead Web Audio jams.
- **Catapult Chaos 3D** — Pinhole-perspective 3D projectile physics on HTML5 Canvas with synthesized sound effects and music.
- **Neon Survivor** — Twin-stick bullet-heaven arena survival with XP upgrade drafts, dash invincibility, combo chains, and CRUSHER mini-bosses.
- **Doom Runner** — 2.5D DDA raycaster with a 32-bit framebuffer, procedural 64x64 textures, z-buffered billboard sprites, and a drop-D heavy metal Web Audio engine.
- **Beat Block** — Rhythm-synced falling block puzzler locked to the `AudioContext` master clock with a 6-stem dynamic synthwave soundtrack (`PERFECT <= 50ms`).

---

## Architectural Codex

Eleven production engineering blueprints and benchmarks published at **[radtome.com/articles](https://radtome.com/articles)**, covering:

- Zero-downtime Postgres migrations and `ACCESS EXCLUSIVE` lock detection with LockLint
- Java 25 & Spring Boot 4 GraalVM Native Images (18ms startup, 36MB RSS)
- Chrome Manifest V3 architecture, SidePanel API, multi-LLM routing, and CSP hardening
- Model Context Protocol (MCP) JSON-RPC 2.0 servers in production
- Multi-tenant hierarchical MongoDB trees & Stripe Connect double-entry ledgers
- Local-first zero-telemetry developer utilities, React 19 + Cloudflare Pages edge delivery, and GitHub Actions v7 CI/CD

---

## Portal Structure

```text
index.html                  # Main showcase portal (Schema.org JSON-LD, accessible tabs/filters)
assets/css/style.css        # Self-hosted Roboto Mono + cyber-minimal terminal design system
assets/js/main.js           # Optimized 30fps Tron canvas, terminal tabs, filters, media switcher
assets/fonts/               # Self-hosted Roboto Mono variable WOFF2 fonts
assets/images/projects/     # WebP screenshots & SVG architecture schematics for all 5 systems
assets/favicon.svg          # RadTome vector emblem
llms.txt                    # Machine-readable site index for AI agents
sitemap.xml / robots.txt    # Search engine discovery
```

No build step required. Static files deploy directly to GitHub Pages with `.nojekyll`.

---

Built and maintained by **Rad Tome**, Lead Systems Architect & Founder — Memphis, TN.
