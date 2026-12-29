# BSsS-proef-final-4

Klantkopie van de agency-starter-4layers-template — Basis 0 (gestart 28-11-2026 vanaf template-main d94cc44, 71 tests groen; gewenste variant voor dit project: A/Edge) (Figma tokens &amp; content) + 3 varianten (Edge/Node-renderer, WordPress/CrocoBuilder, Next.js/App) — altijd maximaal 1 variant live.

## Aanlooproute

![Preview](preview.png)


- `AGENTS.md` — vaste workflow- en governanceregels; lees dit eerst (inclusief het goedkeurings- en rollbackpad én de vaste agentrollen en taakvolgorde, sectie 5).
- `STATUS.md` — huidige live-status: machine-leesbare frontmatter, status­tabel en het canonieke wissel-overzicht (status vóór DNS).
- `CHANGELOG.md` — log van wijzigingen, sync-status en live-wissels (incl. checkboxsemantiek).
- `MIGRATION.md` — vast migratie-recept voor het overzetten van een bestaande site (WordPress, headless of statisch) naar Basis 0.
- `basis-0/` — bron van waarheid: `tokens/tokens.json` (enige bron; `tokens.css` is gegenereerd), `content/pages.json` + `pages.schema.json`, `content/README.md` (renderer-contract), `figma/`.
- `variant-a-edge/`, `variant-b-wordpress/`, `variant-c-app/` — de drie varianten (hooguit één `LIVE`, de rest `STANDBY` op staging/preview).
- `.github/` — CI-gate (`workflows/validate.yml`), `CODEOWNERS` en de PR-template; `scripts/` bevat de validators en de tokens-generator (`generate-tokens-css.mjs`, incl. `--check` voor CI).
- `docs/` — statische documentatie-overzichtspagina voor GitHub Pages (`docs/index.html`, `noindex, nofollow`) met interactieve startchecklist (`docs/checklist.html`: afvinken per fase, export als GitHub-issue of download als Markdown); publiceer uitsluitend deze map (Pages-source: `main` / `docs`) zodat `basis-0/`, `scripts/` en variant-code niet publiek bereikbaar zijn.

## Herkomst
Deze repository is de eerste echte klantkopie van de template [agency-starter-4layers](https://github.com/BBsSolutions-Hosting-FreemiumApps/agency-starter-4layers), gestart op 28-11-2026 vanaf main (d94cc44, 71 tests groen). Het starten van een nieuwe klantkopie staat beschreven in de template-repo (README "Zo start je een klantkopie" en docs/checklist.html, Fase 1).

Openstaande eenmalige instellingen voor deze repo: branch protection op `main` (required pull-request reviews via CODEOWNERS + required statuscheck `Validate`), GitHub Pages-source `main`/`docs` en automatisch head branches verwijderen (zie issue #1).
