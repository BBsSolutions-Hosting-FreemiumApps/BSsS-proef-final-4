# agency-starter-4layers

Agency starter-template met Basis 0 (Figma tokens &amp; content) + 3 varianten (Edge/Node-renderer, WordPress/CrocoBuilder, Next.js/App) — altijd maximaal 1 variant live.

## Aanlooproute
- `AGENTS.md` — vaste workflow- en governanceregels; lees dit eerst (inclusief het goedkeurings- en rollbackpad én de vaste agentrollen en taakvolgorde, sectie 5).
- `STATUS.md` — huidige live-status: machine-leesbare frontmatter, status­tabel en het canonieke wissel-overzicht (status vóór DNS).
- `CHANGELOG.md` — log van wijzigingen, sync-status en live-wissels (incl. checkboxsemantiek).
- `MIGRATION.md` — vast migratie-recept voor het overzetten van een bestaande site (WordPress, headless of statisch) naar Basis 0.
- `basis-0/` — bron van waarheid: `tokens/tokens.json` (enige bron; `tokens.css` is gegenereerd), `content/pages.json` + `pages.schema.json`, `content/README.md` (renderer-contract), `figma/`.
- `variant-a-edge/`, `variant-b-wordpress/`, `variant-c-app/` — de drie varianten (hooguit één `LIVE`, de rest `STANDBY` op staging/preview).
- `.github/` — CI-gate (`workflows/validate.yml`), `CODEOWNERS` en de PR-template; `scripts/` bevat de validators en de tokens-generator (`generate-tokens-css.mjs`, incl. `--check` voor CI).
- `docs/` — statische documentatie-overzichtspagina voor GitHub Pages (`docs/index.html`, `noindex, nofollow`) met interactieve startchecklist (`docs/checklist.html`: afvinken per fase, export als GitHub-issue of download als Markdown); publiceer uitsluitend deze map (Pages-source: `main` / `docs`) zodat `basis-0/`, `scripts/` en variant-code niet publiek bereikbaar zijn.

## Zo start je een klantkopie
1. Kopieer deze template en vul de placeholders in: `[Klantnaam]`, de DNS-neutrale domeinplaceholders (`.example` → het echte klantdomein), vervang de org/repo-URL's in `docs/` (`github.com/[org]/[repo]` → eigen org/repo) en vervang `@BenjaminSmitBBsS` in `.github/CODEOWNERS` door het eigen GitHub-account of team.
2. Wijs in `STATUS.md` exact één variant aan als `LIVE` — statuscommit altijd vóór de DNS-mutatie (zie het wissel-overzicht).
3. Schakel branch protection in op `main` in GitHub: required pull-request reviews (CODEOWNERS) + required statuscheck `Validate` — zie `AGENTS.md`, sectie 4.
