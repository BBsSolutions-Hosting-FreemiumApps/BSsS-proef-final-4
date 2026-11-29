# Changelog — Basis 0

Alle structurele, visuele en tekstuele wijzigingen worden eerst in `basis-0/` doorgevoerd en hier vastgelegd voordat varianten worden bijgewerkt.

## Conventies voor entries en checkboxes
- Elke entry heeft een **datum**, een **auteur** (mens of agent) en een **reden**. Live-wissels registreren bovendien: vóór-/nástatus, artefact (deploy-commit), approver, routecontrole en rollbackdoel.
- **Sync-checkboxsemantiek:** `[ ]` = sync/test voor die variant is nog niet uitgevoerd; `[x]` = uitgevoerd, met vermelding van het type (`bronwijziging`, `documentatie-sync`, `staging-geverifieerd`, `live-deployed`). Wie de wijziging doorvoert, vinkt af — met verwijzing naar de commit of PR waar dat vastligt.
- Een open `[ ]`-vinkje bij een variant **blokkeert** een live-wissel naar die variant totdat de sync is uitgevoerd en afgevinkt (zie het wissel-overzicht in `STATUS.md`, stap 1).

## [2026-11-29] - Fase 5: live-wissel variant A naar proef.bbss.pro
### auteur
- Vibe (regisseur-bouwer) in Ronde 4 (issue #7, PR #8); route (livegang op een echt subdomein van het eigenaarsdomein, host proef.bbss.pro) goedgekeurd door Ben TurnOK (projecteigenaar) op 29-11-2026.
### reden
- Fase 5 van de startchecklist (docs/checklist.html): de eerste livegang van de klantkopie. De proef heeft geen echt klantdomein; met het door de projecteigenaar beschikbaar gestelde subdomein proef.bbss.pro (Cloudflare Pages, zelfde account als de staging-host) wordt de complete live-wissel gerepeteerd: vastgelegde goedkeuring, statuscommit vóór DNS, en na de merge de DNS-koppeling met de productie-build (indexeerbaar).
### Gewijzigd
- `STATUS.md`: livegang vastgelegd in één wissel-commit — `live_domain` → `proef.bbss.pro`, `live_variant: a`, `variants.a.status: live` (B en C blijven standby), `last_switch` volledig gevuld (date 2026-11-29, from_variant null, to_variant a, approved_by "Ben TurnOK (projecteigenaar)", approval_ref issue 7, rollback_target staging-deployment f36ea547 op bsss-proef-final-4.pages.dev, built_by Vibe (regisseur, via GitHub API), reviewed_by Ben TurnOK (PR-keuring)); tabel-rij Variant A synchroon op `LIVE`; intro, live-domein-bullet en approver-parafrase synchroon.
- `scripts/validate-governance.mjs`: `ALLOWED_HOSTS` uitgebreid met `proef.bbss.pro` (live-host variant A, subdomein van het eigenaarsdomein — bewuste klantkopie-uitzondering met comment).
- `scripts/test/validators.test.mjs`: e2e-naalden synchroon met de live-stand — standby-hoofddomein-fixtures (preview_url én tabel-rij) verplaatst naar Variant B, de live-approver-test nullt de ingevulde `last_switch`-velden, en de LIVE/live-normalisatie blijft gedekt.
- `docs/index.html`, `docs/checklist.html` (badge) en `variant-a-edge/README.md`: live-status synchroon (Variant A `LIVE`, live-URL `proef.bbss.pro`).
### Live-wissel (volgens de wissel-conventies)
- Vóórstatus: `live_variant: none` (alle varianten `STANDBY`). Nástatus: `live_variant: a` (Variant A `LIVE`, B/C `STANDBY`) — atomair in één commit.
- Approver: Ben TurnOK (projecteigenaar) — vastgelegd in `STATUS.md` (`last_switch.approved_by` + `approval_ref`: issue 7, routekeuze 29-11-2026).
- Routecontrole + DNS: uitgevoerd ná de squash-merge van PR #8 (main 7dbdff76) — Cloudflare Pages custom domain `proef.bbss.pro` + CNAME-record (proxied); productie-build (`node variant-a-edge/src/build.mjs --production`, indexeerbaar) geüpload als productie-deployment b951422f; healthcheck op live pass (alle 7 pagina's/assets HTTP 200, byte-identiek aan de lokale productie-build, geen noindex); resultaten vastgelegd in de aparte statuscommit op main (`deploy_commit` + `test_status`).
- Rollbackdoel: staging-deployment f36ea547 op bsss-proef-final-4.pages.dev (DNS-record verwijderen, status terug naar none/standby) — bij falen DNS én `STATUS.md` terug.
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — live-deployed: staging-geverifieerd (Fase 4, deployment f36ea547, healthcheck pass 2026-11-29) én wissel naar `LIVE` vastgelegd in deze ronde met vastgelegde goedkeuring (issue 7); de DNS-koppeling + productie-deploy + healthcheck op `proef.bbss.pro` zijn na de merge uitgevoerd en in de aparte statuscommit vastgelegd (CNAME proxied, deployment b951422f, healthcheck pass 2026-11-29)
- [ ] Variant B (WordPress) — n.v.t. in deze proef (geen B-omgeving; sync vereist vóór een eventuele livegang van B)
- [ ] Variant C (Next.js / App) — n.v.t. in deze proef (idem)

## [2026-11-28] - Fase 4: variant A naar Cloudflare Pages staging
### auteur
- Vibe (regisseur-bouwer) in Ronde 3 (issue #5, PR #6); route (Cloudflare Pages, URL ook in STATUS.md) goedgekeurd door BenjaminSmitBBsS (projecteigenaar).
### reden
- Fase 4 van de startchecklist (docs/checklist.html): variant A (Edge) krijgt een echte staging-omgeving op Cloudflare Pages. Lokaal zijn de Fase 4-checks al groen: build (preview, noindex via meta én `_headers`), links (alle navigatie-/cta-hrefs bestaan), geen scripts (geen console-fouten mogelijk), geen formulieren in de proefcontent (n.v.t.), geen interne/meta-lekken in de output. Root-absolute links vereisen hosting op een domein-root: een eigen subdomein op Cloudflare Pages voldoet; subpad-hosting zou een renderer-uitbreiding vergen.
### Gewijzigd
- `scripts/validate-governance.mjs`: `ALLOWED_HOSTS` uitgebreid met `bsss-proef-final-4.pages.dev` (staging-host variant A, bewuste klantkopie-uitzondering met comment).
- `STATUS.md`: `variants.a.preview_url` → `https://bsss-proef-final-4.pages.dev`; `deploy_commit` voorbereid ("volgt na de Fase 4-deploy (statuscommit)"); `test_status` voorbereid op de staging-healthcheck; tabel-rij Variant A synchroon. `live_variant` blijft `none` — dit is staging, geen live-wissel.
- `docs/index.html` en `variant-a-edge/README.md`: Variant A-URL synchroon (readme-sync).
- `scripts/test/validators.test.mjs`: STATUS.md-e2e-naalden synchroon met de nieuwe `preview_url` en tabel-cel.
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — staging-geverifieerd: deploy naar `bsss-proef-final-4.pages.dev` (deployment f36ea547, main 7f42704) + healthcheck pass 2026-11-29: alle 7 pagina's/assets HTTP 200 en byte-identiek aan de lokale build, `X-Robots-Tag: noindex`, links binnen de staging-host OK, geen debug-JSON (vastgelegd in de statuscommit op main, issue #5)
- [ ] Variant B (WordPress) — n.v.t. in deze proef (geen B-omgeving; sync vereist vóór een eventuele livegang van B)
- [ ] Variant C (Next.js / App) — n.v.t. in deze proef (idem)

## [2026-11-28] - Fase 2: proef-tokens en proefcontent voor Basis 0
### auteur
- Vibe (regisseur-bouwer) in Ronde 2 (issue #3, PR #4); opdracht goedgekeurd door BenjaminSmitBBsS (projecteigenaar).
### reden
- Fase 2 van de startchecklist (docs/checklist.html): Basis 0 vullen met een proefpalet en proefcontent voor alle vijf pagina's, zodat variant A renderbaar en testbaar is zonder echte klantdata. Proef zonder echt domein: DNS-neutrale `.example`-verwijzingen blijven staan; `live_variant` blijft `none`.
### Gewijzigd
- `basis-0/tokens/tokens.json`: kleurgroep ingevuld met proefpalet (teal-groen: `primary` `#0f766e`, `surface` `#f2f7f6`, `text` `#0f2420`, `textMuted` `#4a5f5a`, `border` `#d6e2de`); overige token-groepen ongewijzigd.
- `basis-0/tokens/tokens.css`: geregenereerd met `node scripts/generate-tokens-css.mjs`; `--check` groen (geen drift).
- `basis-0/content/pages.json`: placeholder-teksten vervangen door proefcontent op alle vijf pagina's (hero, highlights, page-headers, contact-block); sectietypes en structuur ongewijzigd — geen nieuw sectietype, dus `pages.schema.json` en de tabel in `basis-0/content/README.md` ongewijzigd (checklist-item b4 n.v.t.).
- STATUS.md: ongewijzigd in deze ronde; `variants.a.basis0_commit` wordt direct na de merge bijgewerkt naar de merge-commit in een aparte statuscommit (test_status via de CI-run van PR #4).
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — bronwijziging: build-smoke lokaal groen tegen de nieuwe content (issue #3, PR #4)
- [ ] Variant B (WordPress) — n.v.t. in deze proef (geen B-omgeving; sync vereist vóór een eventuele livegang van B)
- [ ] Variant C (Next.js / App) — n.v.t. in deze proef (idem)

## [2026-11-28] - Klantkopie gestart (BSsS-proef-final-4)
### auteur
- BenjaminSmitBBsS (projecteigenaar) — plan goedgekeurd; uitgevoerd door Vibe (regisseur-bouwer) in Ronde 1 (issue #1, PR #2).
### reden
- Eerste echte klantkopie van de agency-starter-4layers-template (main d94cc44, 71 tests groen): Fase 1-placeholders ingevuld voor klant BSsS-proef-final-4 met variant A (Edge) als gewenste route. Proef zonder echt domein: DNS-neutrale `.example`-domeins behouden (klantnaam wel doorgezet: `bsss-proef-final-4.example`).
### Gewijzigd
- `[Klantnaam]` → `BSsS-proef-final-4` (STATUS.md, basis-0/content/pages.json, basis-0/figma/README.md, docs).
- `[live-domein]` → `www.bsss-proef-final-4.example`; `klantnaam.example` → `bsss-proef-final-4.example` (STATUS.md, docs/index.html, variant-READMEs); test-naalden in scripts/test/validators.test.mjs synchroon meegenomen.
- `github.com/[org]/[repo]` → eigen repo-URL (README.md, docs/index.html).
- `.github/CODEOWNERS`: `@BenjaminSmitBBsS` bevestigd als owner van de klantkopie (comment naar klantkopie-stand).
- STATUS.md-herkomst: variant A `basis0_commit` = kopie-start `d94cc44`; template-rondereferenties vervangen door klantkopie-notities. `live_variant` blijft `none` (geen live-wissel in deze ronde).
- README.md en docs/index.html: kopieer-instructiesecties vervangen door herkomst-secties.
- variant-a-edge/test/guard.test.mjs: render-assertie gesynchroniseerd met de ingevulde klantnaam (de home-titel bevat nu `BSsS-proef-final-4` in plaats van de placeholder `[Klantnaam]`; CI-fix na rode Validate-run).
- variant-a-edge/src/guard.mjs: gedeelde-waarde-uitzondering uitgebreid — een interne waarde die als deel van een publieke waarde voorkomt (bijv. de klantnaam in paginatitels) is geen lek meer. In de template was `meta.brandName` een placeholder; in de klantkopie is het de echte klantnaam. Hiaat in de guard-semantiek van de template; gemeld voor terugvoer naar agency-starter-4layers.
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — bronwijziging: Fase 1-doorvoering in deze ronde (issue #1, PR #2)
- [x] Variant B (WordPress) — documentatie-sync: README-domeinplaceholders doorgezet (PR #2)
- [x] Variant C (Next.js / App) — documentatie-sync: idem (PR #2)

## [2026-11-28] - Initiële setup
### auteur
- BENjamin Smit (projecteigenaar) — repo-aanmaak en initiële governance-bestanden.
### reden
- Neutrale 4-lagen template neerzetten als enige bron van waarheid (Basis 0 + varianten A/B/C, maximaal 1 variant live).
### Toegevoegd
- Template-repository `agency-starter-4layers` aangemaakt als neutrale private template (zonder klantspecifieke data).
- `AGENTS.md` en `STATUS.md` toegevoegd; in de template staat nog geen variant `LIVE` (de 1-Live-regel is van kracht).

### Sync-status naar varianten
- [x] Variant A (Edge / Astro) — documentatie-sync (vastgelegd in Ronde 4, commit cfbdd83: template-governance zonder variantimpact; variant-README's synchroon met Basis 0)
- [x] Variant B (WordPress) — documentatie-sync (Ronde 4, commit cfbdd83; idem)
- [x] Variant C (Next.js / App) — documentatie-sync (Ronde 4, commit cfbdd83; idem)

## [2026-11-28] - Starter-bestanden voor varianten
### auteur
- funbedrukkingen (bouwer-agent, commit 21d794e).
### reden
- Elke variant documenteren met zijn eigen werkafspraak en de koppeling naar Basis 0 (`tokens.json`/`tokens.css`, `pages.json`).
### Toegevoegd
- `variant-a-edge/README.md` met uitleg over de Edge/Astro/HTML5-variant en koppeling met `basis-0/tokens/tokens.css` en `basis-0/content/pages.json`.
- `variant-b-wordpress/README.md` met uitleg over de WordPress + CrocoBuilder-variant en werkafspraak voor synchronisatie via staging.
- `variant-c-app/README.md` met uitleg over de Next.js/App-variant en overdracht van tokens/content uit `basis-0/`.
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — documentatie-sync (commit 21d794e: eigen variant-README met werkafspraak en koppeling naar Basis 0)
- [x] Variant B (WordPress) — documentatie-sync (commit 21d794e; idem)
- [x] Variant C (Next.js / App) — documentatie-sync (commit 21d794e; idem)

## [2026-11-28] - Preview-governance, neutraliteit en governance aangescherpt
### auteur
- funbedrukkingen (bouwer-agent, commit 21f1dcf).
### reden
- Publieke pagina's mogen nooit ruwe bron-, meta- of debug-JSON tonen; previews altijd `noindex`; de template blijft neutraal zonder klantspecifieke data.
### Gewijzigd
- `AGENTS.md`: governance aangescherpt met behoud van de 1-Live-regel (maximaal 1 variant `LIVE`; bij een wissel eerst `STATUS.md` bijwerken en de oude variant direct op `STANDBY`). Nieuwe Stap 5 (preview- en publicatiecheck) en regels 5-7: publieke pagina's tonen nooit ruwe bron-, meta- of debug-JSON; preview/staging altijd `noindex`; template blijft neutraal zonder klantspecifieke testdata.
- `STATUS.md`: neutraal gemaakt — placeholders in plaats van een vooraf ingestelde `LIVE`-variant en geen klantspecifieke syncdata.
- `basis-0/content/pages.json` en `basis-0/tokens/tokens.json`: `meta`-blok gemarkeerd met `"visibility": "internal"` als intern classificatieveld — afdwinging dat interne keys nooit op publieke pagina's worden gerenderd gebeurt via de whitelist-renderregels (zie `basis-0/content/README.md`), niet via het label zelf; domeinplaceholder neutraal gemaakt.
- `basis-0/content/README.md` (nieuw): renderregels voor varianten — alleen publieke content renderen, debug-JSON uitsluitend via `?debug=1` op `noindex`-staging in een ingeklapt `<details>`-blok onderaan.
- `variant-a-edge/README.md`, `variant-b-wordpress/README.md`, `variant-c-app/README.md`: preview- en debugregels toegevoegd (geen bron-/debug-JSON op publieke pagina's, preview `noindex`); `variant-b` is in de template niet langer standaard `LIVE`.

### Sync-status naar varianten
- [x] Preview-/debugregels gedocumenteerd in de README's van Variant A, B en C (documentatie-sync)

## [2026-11-28] - Preview-/debugregel Variant B gelijkgetrokken met A en C
### auteur
- funbedrukkingen (bouwer-agent, commit dc1c0ef).
### reden
- Variant B moest dezelfde expliciete debug-/previewregel krijgen als A en C, zodat het rendercontract in alle drie de varianten gelijk is.
### Gewijzigd
- `variant-b-wordpress/README.md`: debugregel expliciet gemaakt — debug-info (bijv. via `?debug=1`) alleen op `noindex`-staging in een ingeklapt `<details>`-blok onderaan de pagina, nooit prominent, nooit op live. Aansluiting bij de bronregel in `basis-0/content/README.md` en de README's van Variant A en C.

### Sync-status naar varianten
- [x] Preview-/debugregel in Variant B gelijkgetrokken met Variant A en C (documentatie-sync)

## [2026-11-28] - Ronde 1 audit-fixes: wisselvolgorde, brondata en placeholders
### auteur
- funbedrukkingen (bouwer-agent, commit dc1c0ef), naar aanleiding van de audit-rondes.
### reden
- De audit wees op inconsistente wisselvolgorde, nav-links naar 404's, onduidelijke tokens-bronverhouding en resolverende placeholder-domeinen — alle vier in strijd met de Basis-0-bronregel en de 1-Live-regel.
### Gewijzigd
- **Live-wisselvolgorde op één lijn** in `AGENTS.md`, `STATUS.md` en de drie variant-README's: statuswijziging (oude variant op `STANDBY` + nieuwe op `LIVE`) atomair in één statuscommit, altijd vóór de DNS-mutatie, gevolgd door verificatie op live en rollback (DNS én status terug) bij falen. Hiermee is het dubbel-`LIVE`-window uit `STATUS.md` en `variant-b/README.md` gesloten.
- `basis-0/content/pages.json`: ontbrekende pagina's `/over-ons` en `/privacy` toegevoegd aan `pages[]`, zodat de `navigation`-links (header/footer) niet langer naar gegarandeerde 404's wijzen. `basis-0/content/README.md` legt de nav↔`pages[]`-consistentie vast als renderregel.
- **Tokens-bronverhouding vastgelegd:** `basis-0/tokens/tokens.json` is de enige bewerkbare bron (meta-veld `generates`); `tokens.css` is gemarkeerd als gegenereerd artefact ("niet direct bewerken"). Verwijzingen bijgewerkt in `AGENTS.md`, `basis-0/figma/README.md` en de README's van Variant A, B en C.
- **DNS-neutrale placeholders:** alle resolverende placeholder-domeinen (`klantnaam.nl`, `a-klantnaam.pages.dev`, `app-klantnaam.vercel.app`, `staging.klantnaam.nl`) vervangen door `.example`-placeholders in `STATUS.md` en de variant-README's; `AGENTS.md` regel 7 en `content/README.md` schrijven DNS-neutrale placeholders nu voor.
- `STATUS.md` en `variant-b-wordpress/README.md`: het live-hoofddomein is gelabeld als *bestemming* bij livegang — niet als actieve status van de `STANDBY`-variant B, die nu een eigen staging-placeholder heeft.

### Sync-status naar varianten
- [x] Documentatie-sync in README's van Variant A, B en C (wisselvolgorde, placeholders, tokens-verwijzing)

## [2026-11-28] - Ronde 2 audit-fixes: machine-status, goedkeuring, schema en rendercontract
### auteur
- funbedrukkingen (bouwer-agent, commit dc1c0ef), naar aanleiding van de audit-rondes.
### reden
- De status was niet machine-leesbaar, het goedkeuringspad ontbrak, `pages.json` had geen gevalideerd schema en het rendercontract voor interne keys bestond alleen als proza.
### Toegevoegd
- `STATUS.md`: machine-leesbare YAML-frontmatter (`schema_version`, `live_variant: none`, `variants.a/b/c` met `status`, `preview_url`, `basis0_commit`, `deploy_commit`, `test_status`, en `last_switch` met `date`/`from_variant`/`to_variant`/`approved_by`/`approval_ref`/`rollback_target`). Invarianten gedocumenteerd: `live_variant` maximaal één variant, frontmatter en tabel synchroon in één statuscommit.
- `basis-0/content/pages.schema.json` (nieuw): JSON Schema (draft 2020-12) voor `pages.json` met de whitelist (`navigation`, `cta`, `pages`), verplichte `visibility: internal` op alle overige top-level keys, de `sections[].type`-enum (`hero`, `highlights`, `page-header`, `contact-block`) en verplichte velden per type. `$schema`-verwijzing toegevoegd in `pages.json`.
- `CHANGELOG.md`: conventies-blok voor entries (datum/auteur/reden; live-wissels met vóór-/nástatus, artefact, approver, routecontrole, rollbackdoel) en checkboxsemantiek (`bronwijziging`/`documentatie-sync`/`staging-geverifieerd`/`live-deployed`; open vinkje blokkeert live-wissel).

### Gewijzigd
- **Goedkeuringspad vastgelegd** in `AGENTS.md` (Stap 4) en `STATUS.md` (sectie "Goedkeuring"): elke live-wissel/DNS-mutatie vereist voorafgaande goedkeuring van de benoemde approver (klantkopie: projecteigenaar/opdrachtgever; template: niemand benoemd), vastgelegd in `last_switch.approved_by`/`approval_ref` én de wissel-entry — zonder vastgelegde goedkeuring geen DNS-mutatie. Wissel-overzicht uitgebreid met goedkeurings- en `last_switch`-stappen.
- **`visibility: internal`-renderregel gegeneraliseerd** in `AGENTS.md`, `basis-0/content/README.md` en de drie variant-README's: renderer-contract met exacte whitelist `navigation`/`cta`/`pages`; elke andere top-level key met `visibility: internal` wordt nooit gerenderd in geen enkele payload (HTML, bundles, RSC-data, API, sourcemaps); `visibility: internal` is een classificatieveld — de whitelist is de afdwinging; debug op live volledig uit (`?debug=1` genegeerd/404). Variant B heeft nu dezelfde expliciete allowlist als A en C.
- Oude CHANGELOG-claim gecorrigeerd: `visibility: internal` "garandeert" geen lekpreventie — het is een classificatieveld dat via allowlist-rendering en controles wordt afgedwongen.
- `basis-0/content/README.md` en `basis-0/figma/README.md`: sectietype-tabel en schema-verwijzing toegevoegd; `pages.schema.json` is gezaghebbend voor `sections[].type`.

### Sync-status naar varianten
- [x] Documentatie-sync in README's van Variant A, B en C (allowlist/debugcontract + schema-verwijzing)

## [2026-11-28] - Ronde 3 audit-fixes: CI-gate, CODEOWNERS en PR-template
### auteur
- funbedrukkingen (bouwer-agent, commit dc1c0ef), naar aanleiding van de audit-rondes.
### reden
- De governance-regels waren tot dan alleen proza; ze moesten ook door tooling worden afgedwongen (CI-gate, CODEOWNERS, PR-checklist).
### Toegevoegd
- `.github/workflows/validate.yml` (nieuw): CI-gate op PR's en pushes naar `main` — JSON-syntaxis, `pages.json` tegen `pages.schema.json` (ajv, draft 2020-12), nav↔pages-invariant, tokens-drift, de 1-Live-regel (`count(live) ≤ 1`, frontmatter↔tabel-sync, hoofddomein niet actief bij `STANDBY`) en DNS-neutrale placeholders.
- `scripts/validate-content.mjs` en `scripts/validate-governance.mjs` (nieuw): dependency-vrije validators die dezelfde checks lokaal en in CI draaien.
- `.github/CODEOWNERS` (nieuw): verplichte review-eigenaren voor `basis-0/`, `AGENTS.md`, `STATUS.md`, `CHANGELOG.md`, `README.md`, `.github/` en `scripts/` — met `@[GITHUB-TEAM-NAAM]` als in te vullen placeholder in de klantkopie.
- `.github/pull_request_template.md` (nieuw): PR-checklist met bron-/preview-eisen én het vastgelegde goedkeurings- en rollbackpad bij live-wissels (approver, statuscommit vóór DNS, `last_switch`/`rollback_target`, postdeploy-verificatie).
- `AGENTS.md` sectie 4 "Afdwinging" (nieuw): verwijst naar CI, CODEOWNERS en PR-gate in plaats van alleen proza-regels.
- `README.md`: aanlooproute toegevoegd (documentatie-index, klantkopie-start in 3 stappen, verwijzing naar branch protection).

### Sync-status naar varianten
- [x] Variant A (Edge / Astro) — documentatie-sync (vastgelegd in Ronde 4, commit cfbdd83: CI/CODEOWNERS/PR-template zijn template-governance zonder variantimpact; variant-README's synchroon met Basis 0)
- [x] Variant B (WordPress) — documentatie-sync (Ronde 4, commit cfbdd83; idem)
- [x] Variant C (Next.js / App) — documentatie-sync (Ronde 4, commit cfbdd83; idem)

## [2026-11-28] - Ronde 4: open restpunten weggewerkt (neutraliteit, generator, debug-auth, definities)
### auteur
- funbedrukkingen (bouwer-agent, commits ade9178 + cfbdd83).
### reden
- Resterende audit-punten wegwerken: neutrale CODEOWNERS-placeholder, aantoonbaar synchroon `tokens.css`, debugweergave achter authenticatie, en een definitie van "synchroon met Basis 0".
### Gewijzigd
- `.github/CODEOWNERS`: de ingevuld echte GitHub-handle (incl. TODO-comment) vervangen door de placeholder `@[GITHUB-TEAM-NAAM]` met invulinstructie — de template blijft neutraal (AGENTS.md regel 7: geen echte GitHub-gebruikers/teams in de template); sluit nu aan bij de claim in de ronde-3-entry en `README.md`.
- `scripts/generate-tokens-css.mjs` (nieuw): dependency-vrije generator die `tokens.css` uit `tokens.json` genereert, met `--check`-modus (exit 1 bij drift) voor CI. `tokens.css` is na regeneratie byte-identiek — het "gegenereerde artefact" is nu aantoonbaar synchroon met de enige bron.
- `.github/workflows/validate.yml`: extra CI-stap `node scripts/generate-tokens-css.mjs --check` (tokens-driftpreventie op PR's en pushes naar `main`).
- `AGENTS.md`: **map vs. branch gedefinieerd** — in de template leven varianten als mappen; in de klantkopie mogen A/C ook als branches (`variant-a`/`variant-c`), met `STATUS.md`/`CHANGELOG.md` op `main` als enige gezaghebbende bron. Tokens-sync vermeldt de generator. Debugweergave op staging nu expliciet `noindex` **én achter authenticatie** (bijv. HTTP basic auth) — `?debug=1` zonder auth is geen afgeschermde weergave.
- `STATUS.md`: definitie van "synchroon met Basis 0" in het wissel-overzicht stap 1 (`variants.<id>.basis0_commit` ingevuld/gelijk aan de basis-0-commit én geen open sync-vinkje in `CHANGELOG.md`).
- `basis-0/content/README.md` en de README's van Variant A, B en C: debugregel aangescherpt (staging-debug achter authenticatie) en tokens-bullet verwijst naar de generator.
- `README.md`: scripts-index vermeldt nu ook de tokens-generator.

### Sync-status naar varianten
- [x] Documentatie-sync in README's van Variant A, B en C (generator-verwijzing + debug-authenticatie); geen codewijziging nodig — Basis 0-content ongewijzigd
- De open vinkjes bij "Initiële setup" en "Ronde 3" betroffen template-governance zonder variantimpact; met bovenstaande documentatie-sync zijn de variant-README's synchroon met Basis 0. In de template is geen live-wissel gepland.

## [2026-11-28] - Ronde 5: Variant A reference-renderer met runtime-afdwinging van het publieke contract
### auteur
- funbedrukkingen (bouwer-agent, commit 91eb1cc).
### reden
- De audit-synthese wees uit dat `visibility: internal`, de whitelist en de debug/noindex-regels tot dan alleen als proza/CI-check bestonden — er was geen applicatiecode die ze runtime afdwingt (varianten bevatten alleen README's).

### Toegevoegd
- `variant-a-edge/src/allowlist.mjs`: `toPublicDto()` — expliciete allowlist/DTO (`navigation`, `cta`, `pages` + per veld whitelists); interne keys en onbekende velden worden weggefilterd, missende publieke key → fail-fast.
- `variant-a-edge/src/guard.mjs`: `assertNoInternalLeak()` — harde blokkade vóór elke response/build (raw + geëscapete vorm); gooit bij lek van interne keys, `"visibility"`-marker of geserialiseerde interne JSON.
- `variant-a-edge/src/render.mjs` + `html.mjs`: statische renderer (geen client-side JS) die alleen de DTO rendert, guard draait vóór output; debugblok alleen als `debug: true` (nooit in productie).
- `variant-a-edge/src/server.mjs`: edge-style handler — non-productie krijgt `X-Robots-Tag: noindex, nofollow` op élke response; staging/preview achter HTTP basic auth (`STAGING_USER`/`STAGING_PASS`); `?debug=1` in productie → 404, elders alleen ná auth; routes: pagina-slugs + `/api/pages` (DTO-only), alles else 404; guard-blokkade → 404 zonder body-lek.
- `variant-a-edge/src/build.mjs` (statische preview-build naar `dist/` met noindex meta + `_headers`), `src/serve.mjs` (lokale preview-server), `package.json`, `.gitignore`.
- `variant-a-edge/test/` (nieuw, `node --test`, 19 tests): allowlist/DTO-filtering incl. gepoisonde bron, guard-blokkades, server: productie 200 zonder noindex/debug, `?debug=1`→404 in productie, staging 401 zónder auth / 200 mét auth + noindex header én meta, debugblok onderaan, API DTO-only, onbekende routes 404, build-smoke.
- `.github/workflows/validate.yml`: CI-stap `node --test "variant-a-edge/test/*.test.mjs"` + build-smoke.

### Sync-status naar varianten
- [x] Variant A: reference-code + tests (bronwijziging in variant conform contract uit `basis-0/content/README.md`)
- [x] Variant B (WordPress) — documentatie-sync (Ronde 4, commit cfbdd83); in de template bewust geen code in de variant-map, dus geen code-sync van toepassing — de sync-plicht voor B ontstaat pas in de klantkopie bij de eerste code-wijziging in Variant B (eigen entry + vinkje)
- [x] Variant C (Next.js / App) — idem als Variant B (documentatie-sync Ronde 4, commit cfbdd83; code-sync pas in de klantkopie)

## [2026-11-28] - Ronde 6: Pages-overzichtspagina en afscherming interne bronbestanden
### auteur
- BENjamin Smit (projecteigenaar, commit 2165c17).
### reden
- De GitHub Pages-omgeving publiceerde de volledige repo-root: interne bronbestanden (`basis-0/`), validators en variant-code waren publiek URL-bereikbaar, de site was niet `noindex` en de Pages-omgeving was nergens geregistreerd. Dit staat op gespannen voet met `AGENTS.md` (Stap 5 en regels 5-6) en `basis-0/content/README.md` (geen ruwe bron- of meta-JSON op publieke URL's; preview altijd `noindex, nofollow`).

### Toegevoegd
- `docs/index.html` (nieuw): statische documentatie-overzichtspagina als enige gepubliceerde content — samenvatting van de README-aanlooproute, de actuele status- en variantentabel uit `STATUS.md` (`live_variant: none`; alle varianten `STANDBY`) en een mappenoverzicht met klikbare verwijzingen naar de bestanden op GitHub. `noindex, nofollow` via meta-robots; geen ruwe bron-, meta- of debug-JSON op de pagina. NB: pas in de klantkopie de org/repo-verwijzingen in dit bestand aan.
- `.github/CODEOWNERS`: `/docs/` toegevoegd als verplicht review-pad (enige gepubliceerde map op de Pages-site).

### Gewijzigd
- `README.md`: aanlooproute uitgebreid met `docs/` — GitHub Pages publiceert uitsluitend deze map (Pages-source: `main` / `docs`), zodat `basis-0/`, `scripts/` en variant-code niet publiek bereikbaar zijn.
- `scripts/validate-governance.mjs`: `github.com` toegevoegd aan `ALLOWED_HOSTS` (infrastructuur-host voor klikbare GitHub-verwijzingen in `docs/index.html`; geen klantdomein, dus zonder effect op de DNS-neutraliteitseis voor klantdomeinen).

### Governance-check
- `basis-0/`, `variant-a-edge/`, `variant-b-wordpress/` en `variant-c-app/` zijn **niet aangeraakt**; `STATUS.md` is **ongewijzigd** (`live_variant: none`, geen live-wissel; 1-Live-regel intact).
- Handmatige actie na merge (niet via commit te regelen): zet in GitHub Settings, Pages de source om van "Deploy from a branch: `main` / `(root)`" naar "`main` / `/docs`". Daarmee zijn `basis-0/`, `scripts/` en de variant-code niet langer publiek bereikbaar; `docs/index.html` is dan de enige pagina op de Pages-site.

### Sync-status naar varianten
- [x] Documentatie-sync (template-governance zonder variantimpact; geen codewijziging in `basis-0/` of varianten)

## [2026-11-28] - Ronde 7: agentrollen en taakvolgorde vastgelegd in AGENTS.md
### auteur
- BENjamin Smit (projecteigenaar, commit 6a98cd3).
### reden
- De audit wees uit dat `AGENTS.md` lagen, content en DNS reguleert, maar niet wie bouwt, wie reviewt en wie merged. De vaste AI/LLM-rollen en taakvolgorde bestonden alleen buiten de repo; voor een template die door agents wordt gebruikt horen ze in de hoogste norm thuis.

### Toegevoegd
- `AGENTS.md` sectie 5 (nieuw): vaste agentrollen — regisseur (Vibe), ontwerp- en reviewfase (Antigravity + EGM), onderzoeker/meetende inspecteur (Perplexity, read-only), bouwers (Mistral Code CLI, Cline, Devin, Antigravity met vaste rotatie), PR-reviewer (Copilot), onafhankelijke auditors (Claude/ChatGPT/DeepSeek) en eindkeuring/merge door de projecteigenaar — plus de vaste taakvolgorde per opdracht: GitHub-issue met acceptatiecriteria → voorfase op vraagtype (EGM bij ontwerpvraagstuk, Perplexity bij feitelijk vraagstuk) → audit eerst (alleen rapporteren) → één bouwer tegelijk (nooit twee AI-tools tegelijk op dezelfde repo) → PR-review → synthese → squash-only merge, main eerst daarna readme-sync.
- `STATUS.md`: machine-leesbare velden `last_switch.built_by` en `last_switch.reviewed_by` (bouwer en reviewer van de PR/wissel), zodat de agentinzet ook in de statusbron vastligt.

### Gewijzigd
- `README.md` en `docs/index.html`: de `AGENTS.md`-bullet in de aanlooproute vermeldt nu de agentrollen en taakvolgorde (sectie 5).
- `STATUS.md`: sectie "Goedkeuring" schrijft voor om `built_by`/`reviewed_by` bij elke wissel in te vullen.

### Governance-check
- Geen live-wissel: `live_variant: none`, alle varianten `STANDBY`; de 1-Live-regel is intact. `basis-0/` en de variant-mappen zijn niet aangeraakt; geen content- of tokens-wijziging.

### Sync-status naar varianten
- [x] Documentatie-sync (template-governance zonder variantimpact; `basis-0/` ongewijzigd)

## [2026-11-28] - Ronde 8: MIGRATION.md (migratie-recept bestaande site naar Basis 0)
### auteur
- BENjamin Smit (projecteigenaar, commits bf56d4d / acb71d7 / 9762367).
### reden
- De 4-lagenstructuur had geen vast recept voor de omgekeerde richting: een bestaande site of systeem (WordPress, headless zoals Sanity, of een code-variant) overzetten naar Basis 0. Zonder recept dreigt ad-hoc reverse-engineering en directe variant-naar-variant-conversie, in strijd met de één-bron-regel.

### Toegevoegd
- `MIGRATION.md` (nieuw): vast migratie-recept — audit eerst (alleen rapporteren), sectietypes vaststellen en zo nodig eerst `pages.schema.json` + `basis-0/content/README.md` uitbreiden, design terug naar `tokens.json` (regenereren via de generator), content normaliseren naar `pages.json` (whitelist + validatie), bron eerst en daarna pas uitzetten naar variant(en), testen op staging. Inclusief moeilijkheidsindicatie per brontype (statisch laag, headless middel, WordPress hoog) en de harde regels: altijd via Basis 0, nooit direct variant-naar-variant, de live bron-site uitsluitend lezen.

### Gewijzigd
- `AGENTS.md`: verwijzing naar het migratie-recept in sectie 1 (onder de Live-regel).
- `README.md` en `docs/index.html`: `MIGRATION.md` opgenomen in de aanlooproute.

### Governance-check
- Geen live-wissel: `live_variant: none`; de 1-Live-regel is intact. `basis-0/` en de variant-mappen zijn niet aangeraakt; geen content- of tokens-wijziging. `STATUS.md` in deze ronde ongewijzigd.

### Sync-status naar varianten
- [x] Documentatie-sync (template-governance zonder variantimpact; `basis-0/` ongewijzigd)

## [2026-11-28] - Ronde 9: interactieve startchecklist (docs/checklist.html)
### auteur
- BENjamin Smit (projecteigenaar, commit 67289b6).
### reden
- "Website beginnen" met de template vroeg om een praktische afvinklijst: wat is al geregeld, wat moet nog. De documentatiepagina beschrijft de route, maar biedt geen klikbare status per project.

### Toegevoegd
- `docs/checklist.html` (nieuw): interactieve startchecklist in zes fasen (repo & template, Basis 0, migratie bestaande site, variant, live-wissel, nazorg). Vinkjes worden per projectnaam uitsluitend lokaal in de browser bewaard (localStorage, geen server); voortgang per fase; export als kant-en-klare GitHub-issue-tekst met acceptatiecriteria en download als Markdown-bestand. Volledig client-side en dependency-vrij, `noindex, nofollow`, geen koppeling naar interne bronbestanden.
- `README.md` en `docs/index.html`: verwijzingen naar de startchecklist (aanlooproute en mappenoverzicht).

### Governance-check
- Geen live-wissel: `live_variant: none`; de 1-Live-regel is intact. `basis-0/` en de variant-mappen zijn niet aangeraakt; `STATUS.md` ongewijzigd; geen resolverende domeinen toegevoegd.

### Sync-status naar varianten
- [x] Documentatie-sync (template-governance zonder variantimpact; `basis-0/` ongewijzigd)
## [2026-11-28] - Ronde 10: merge- en PR-regels afgestemd op de bouwfase-automatisering
### auteur
- Vibe (regisseur), op besluit van Ben (projecteigenaar), naar aanleiding van de rolverificatie door Devin (28-11-2026).

### reden
- De projecteigenaar heeft besloten squash-only en branch protection (required reviews + required check Validate) voor deze template niet in te schakelen, omdat dit de geautomatiseerde AI-bouw in de bouwfase frictie geeft. De rolverificatie wees op drift tussen AGENTS.md en de repo-praktijk (niet-squash merges, directe commits op main); de regel is nu aangepast in plaats van de instelling.

### Gewijzigd
- `AGENTS.md` sectie 4: branch protection en review-verplichting expliciet als advies voor klantkopieën gemarkeerd; voor de template zelf bewust niet ingeschakeld.
- `AGENTS.md` sectie 5: bouwers leveren bij voorkeur branch + PR, met directe commits op main toegestaan in de bouwfase (één bouwer tegelijk, CHANGELOG-plicht); squash is voorkeur, niet verplicht; de goedkeuringsplicht blijft staan voor DNS-mutaties en live-wissels.

### Governance-check
- Geen live-wissel: `live_variant: none`; de 1-Live-regel is intact. `basis-0/` en de variant-mappen zijn niet aangeraakt; geen content- of tokens-wijziging; `STATUS.md` ongewijzigd.

### Sync-status naar varianten
- [x] Documentatie-sync (template-governance zonder variantimpact; `basis-0/` ongewijzigd)

## [2026-11-28] - Ronde 11: CHANGELOG- en STATUS-consistentie (issue #6)
### auteur
- Vibe (bouwer, ronde 11), in opdracht van de projecteigenaar via issue #6 (triage goedgekeurd; resterende MIDDEL-bevindingen van de Devin-audit).
### reden
- De CHANGELOG-entries voldeden niet alle aan het eigen conventie-blok (datum/auteur/reden), de Ronde 2-entry gebruikte verouderde `last_switch`-veldnamen, open sync-vinkjes konden een niet-bedoelde live-wissel blokkeren, en de `variants.a`-velden in `STATUS.md` stonden op `null` hoewel Ronde 5 Variant A had afgevinkt — waardoor de eigen definitie van "synchroon met Basis 0" niet klopte.
### Gewijzigd
- `CHANGELOG.md`: elke bestaande entry heeft nu een `### auteur` en `### reden` conform het conventie-blok bovenaan het bestand (auteur naar git-history van de bijbehorende commits).
- `CHANGELOG.md` (Ronde 2-entry): `last_switch`-veldnamen `from`/`to` gecorrigeerd naar `from_variant`/`to_variant`, conform `STATUS.md`.
- `CHANGELOG.md`: open sync-vinkjes bij "Initiële setup", "Ronde 3" en "Ronde 5" (B en C) afgevinkt met toelichting en verwijzing (documentatie-sync Ronde 4, commit cfbdd83; B/C in de template bewust zonder code, code-sync pas in de klantkopie). De checkboxsemantiek zelf is onverkort van kracht.
- `STATUS.md`: `variants.a.basis0_commit` ingevuld met `cfbdd837e6eb47934b01dbf4fc5a19370cda91ac` (laatste basis-0-wijziging, Ronde 4 — Variant A-code gesynchroniseerd in Ronde 5, commit 91eb1cc), `variants.a.test_status` met de testuitslag (`pass 2026-11-28`, 19 tests, commit 91eb1cc), en `variants.a.deploy_commit` expliciet gemarkeerd als n.v.t. (in de template draait geen preview-deploy).
### Governance-check
- Geen live-wissel: `live_variant: none` ongewijzigd; de 1-Live-regel is intact. `basis-0/content` en `basis-0/tokens` zijn niet aangeraakt; geen content- of tokens-wijziging. `node scripts/validate-content.mjs` en `node scripts/validate-governance.mjs` geslaagd.
### Sync-status naar varianten
- [x] Documentatie-sync (governance-fix zonder variantimpact; `basis-0/` ongewijzigd)

## [2026-11-28] - Ronde 12: resterende LAAG-bevindingen Devin-audit (issue #8)
### auteur
- Vibe (bouwer, ronde 12), in opdracht van de projecteigenaar via issue #8 (slotronde van de Devin-audit van 28-11-2026).
### reden
- Zes LAAG-bevindingen uit de audit waren open: ongedefinieerde term "readme-sync", Variant A abusievelijk "Astro" terwijl de code een dependency-vrije Node-renderer is, Gemini alleen in de taakvolgorde en niet in de rollenlijst, geen branch-hygiëne-afspraak, een ongeldige `@[GITHUB-TEAM-NAAM]`-placeholder in CODEOWNERS, en GitHub-links in de publieke docs die voor buitenstaanders een 404 geven bij een privé-repo.
### Gewijzigd
- `AGENTS.md`: **readme-sync gedefinieerd** (sectie 5: geen aparte readme-branch — `README.md`/`docs/` worden in dezelfde PR/commit als de wijziging bijgewerkt); **Variant A-naamgeving** gecorrigeerd naar "Edge / Node-renderer (statisch, geen dependencies)" (sectie 1; "Sanity + Astro" → "Sanity + statische frontend"); **Gemini toegevoegd aan de rollenlijst** (late architectuur- en templatereview: Antigravity/Gemini, matching met taakvolgorde stap 5); **branch-hygiëne-afspraak** vastgelegd (gemergde head-branches direct na merge verwijderd; instelling "Automatically delete head branches" door de projecteigenaar); regel 7 en sectie 4 aangepast aan de geldige CODEOWNERS-eigenaar; **docs-linksbeleid** vastgelegd in Stap 5 (Pages-site publiek, repo privé — links in `docs/` werken alleen voor teamleden met repo-toegang, zichtbaar vermeld in de docs).
- `.github/CODEOWNERS`: ongeldige placeholder `@[GITHUB-TEAM-NAAM]` vervangen door `@BenjaminSmitBBsS` (geldig template-owner), met comment dat elke klantkopie dit door het eigen account/team vervangt (verplichte stap, zie `MIGRATION.md` sectie 4).
- `README.md`, `STATUS.md`, `docs/index.html`: Variant A consistent hernoemd (Edge/Node-renderer); CODEOWNERS-instructie bijgewerkt (`@BenjaminSmitBBsS` vervangen in de klantkopie).
- `docs/index.html`: zichtbare melding dat de GitHub-links alleen werken voor teamleden met toegang tot de privé-repo; `docs/checklist.html`: fase-1-item mee bijgewerkt.
- `variant-a-edge/README.md` en `variant-c-app/README.md`: naamgeving consistent met de werkelijke code (Node/Edge-renderer zonder dependencies); **geen code-wijziging** in de varianten.
- `MIGRATION.md` sectie 4: CODEOWNERS-vervanging als verplichte stap bij de klantkopie gedocumenteerd.
- **Branch-opruim:** de gemergde remote branches `vibe/ronde-7-agentrollen`, `vibe/ronde-9-checklist`, `vibe/ronde-10-merge-regels` en `vibe/ronde-11-changelog-status` zijn na merge verwijderd.
### Governance-check
- Geen live-wissel: `live_variant: none` ongewijzigd; de 1-Live-regel is intact. `basis-0/content`, `basis-0/tokens` en de code van de varianten zijn niet aangeraakt. `node scripts/validate-content.mjs` en `node scripts/validate-governance.mjs` geslaagd.
### Sync-status naar varianten
- [x] Documentatie-sync (template-governance zonder variantimpact; `basis-0/` en variant-code ongewijzigd)
## [2026-11-28] - Ronde 13: drie HOOG-bevindingen Antigravity-audit + meenemers (issue #10)
### auteur
- Vibe (bouwer, ronde 13), in opdracht van de projecteigenaar via issue #10 (drie HOOG-bevindingen uit de Antigravity-audit van 28-11-2026, onafhankelijk geverifieerd door de regisseur, plus twee goedkope meenemers).
### reden
- Drie HOOG-bevindingen waren reëel: (1) fail-open `?debug=1` op non-productie — zonder geconfigureerde auth (STAGING_USER leeg) serveerde de server de ruwe bron-JSON zonder login; (2) escape-bug in `guard.mjs` — de guard zocht ruwe naalden in `escapeHtml(output)`, waardoor geëscapete HTML-lekken (incl. het pretty-printed debug-blok) onopgemerkt bleven; (3) Variant A miste een `/tokens.css`-route en `tokens.css` bevatte geen enkele selector die de tokens toepaste. Meenemers: `/MIGRATION.md` ontbrak in CODEOWNERS en `tokens.json` noemde abusievelijk nog "Astro".
### Gewijzigd
- `variant-a-edge/src/server.mjs`: `?debug=1` is nu fail-closed — in productie én op non-productie zonder geconfigureerde authenticatie → 404; alleen na geslaagde auth volgt de debugweergave (code nu consistent met de comment bovenin het bestand). Nieuwe `/tokens.css`-route serveert `basis-0/tokens/tokens.css` met `content-type: text/css` (op non-productie mét `X-Robots-Tag: noindex`). Het debugblok wordt ná de server-guard appended, zodat de gefixte guard de legitieme geauthenticeerde debugweergave niet blokkeert.
- `variant-a-edge/src/guard.mjs`: escape-bug hersteld — elke naald wordt zowel ruw als geëscapet (`escapeHtml` van de naald) in de output gezocht; whitespace wordt genormaliseerd zodat pretty-printed (geformatteerde) JSON-lekken óók worden gevangen; de geserialiseerde check dekt compact, pretty-printed en per-veld geëscapete vormen.
- `variant-a-edge/src/render.mjs`: `appendDebugBlock` geëxporteerd; rendercontract ongewijzigd (guard vóór append van het debugblok).
- `scripts/generate-tokens-css.mjs`: vaste thematische sectie in de templating — `tokens.css` past de `:root`-variabelen nu toe op `body`, `header`, `.hero`, `.cta`, `.highlights`, `.page-header`, `.contact-block` en `footer` via `var(--color-*)`, `var(--font-*)` en `var(--space-*)`. `tokens.css` opnieuw gegenereerd uit `tokens.json` (nooit handmatig bewerkt) — CI `--check` ziet geen drift.
- `variant-a-edge/src/build.mjs`: ongewijzigd; de statische build kopieert `tokens.css` nog steeds naar `dist/` (build-smoke groen).
- `.github/CODEOWNERS`: `/MIGRATION.md` toegevoegd als beschermd governance-document.
- `basis-0/tokens/tokens.json`: `meta.description` — "Astro" vervangen door de werkelijke stack "Edge/Node-renderer" (Ronde 12-naamgeving).
- Tests: 19 → 29 (`node --test`, alle groen): fail-closed debug zonder auth-config (404, óók mét authorization-header), `?debug=1` mét auth → 200 met `<details>`-blok onderaan, `/tokens.css` → 200 `text/css` (noindex op staging, 401 zonder auth), guard blokkeert geëscapet lek / pretty-printed debug-blok / per-veld geëscapete waarden, legitieme debugweergave blijft werken, en `dist/tokens.css` bevat de token-toepassing op alle genoemde selectoren.
### Governance-check
- Geen live-wissel: `live_variant: none` ongewijzigd; de 1-Live-regel is intact; geen DNS-mutatie. `basis-0/content` en de DTO/allowlist-structuur zijn ongewijzigd. `node --test` (29 pass), `node scripts/validate-content.mjs`, `node scripts/validate-governance.mjs` en `node scripts/generate-tokens-css.mjs --check` geslaagd. Geen ruwe bron-, meta- of debug-JSON op publieke pagina's; `?debug=1` blijft noindex, achter auth, in een ingeklapt `<details>`-blok onderaan.
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — code- en tokens-sync in deze PR (`server.mjs`/`guard.mjs`/`render.mjs` + gegenereerde `tokens.css`; build-smoke naar `dist/` groen)
- [x] Variant B (WordPress) — n.v.t. in de template (standby, geen code)
- [x] Variant C (Next.js / App) — n.v.t. in de template (standby, geen code)

## [2026-11-28] - Ronde 14: vier HOOG-bevindingen Copilot-app-audit + meenemers (issue #12)
### auteur
- Vibe (bouwer, ronde 14), in opdracht van de projecteigenaar via issue #12 (vier HOOG-bevindingen uit de Copilot-app-audit van 28-11-2026 op main c508fa1, onafhankelijk geverifieerd door de regisseur, plus drie meenemers).
### reden
- Vier reële HOOG-bevindingen: (1) live/preview-conflict — de build hardcodeerde `noindex` + `_headers` zonder productie-optie en de server deed `(NODE_ENV ?? 'production')`, dus een ontbrekende NODE_ENV betekende stille livegang (indexeerbaar, zonder auth); (2) onveilige build — `rmSync` op elk willekeurig `--out`-pad (incl. `--out .`) en ongevalideerde slugs in de output-map (traversal met `..`); (3) guard-veldlek — een losse interne veldwaarde (bijv. `meta.render`) ging ongehinderd door de guard; (4) geen slug/href-validatie in de allowlist — `//extern.example` werd een protocol-relatieve off-site link. Meenemers: typo "erweit" in `render.mjs`, ontbrekende viewport-meta, `/tokens.css` niet door de leak-guard.
### Gewijzigd
- `variant-a-edge/src/build.mjs`: nieuwe `--production`-optie (géén noindex-meta, géén `_headers`; preview blijft de default met noindex); `assertSafeOutDir()` weigert vóór enige `rmSync` de repo-root, variant-root, `src/`, `test/`, `.` en alle paden dáárboven (binnen de repo is alléén `variant-a-edge/dist` een geldige output-root); `assertSafeSlug()` eist `/` of `^/[a-z0-9-]+(/[a-z0-9-]+)*$` — fail-fast bij `..`-traversal; CLI exit 1 met duidelijke foutmelding.
- `variant-a-edge/src/server.mjs`: fail-safe — alléén expliciete `NODE_ENV=production` is productie; bij ontbrekende NODE_ENV preview-gedrag (noindex). `/tokens.css` passeert nu óók `assertNoInternalLeak` (→ 404 bij lek; waarden uit `tokens.json`-meta gelden voor dit gegenereerde asset als gedeelde provenance-waarden).
- `variant-a-edge/src/guard.mjs`: veldlek gedicht — élke stringwaarde uit interne top-level keys is een naald (ruw én geëscapet), met uitsluiting van gedeelde placeholders (`[Klantnaam]` e.d.), waarden die óók publiek voorkomen, te korte waarden (< 4 tekens, bijv. `"nl"`) en expliciete `allowValues`.
- `variant-a-edge/src/allowlist.mjs`: `assertSafePath()` — navigation-slugs, cta-hrefs en page-slugs moeten same-origin paden zijn (begint met `/`, geen `//`, geen `..`, geen scheme zoals `javascript:`); schending → fail-fast in `toPublicDto`.
- `variant-a-edge/src/render.mjs`: viewport-meta (`width=device-width, initial-scale=1`) op élke pagina; typo "erweit" → "uitbreiden" (de "noint"-typo in de comment was op main c508fa1 al hersteld naar "noindex").
- `variant-a-edge/src/serve.mjs`: logregel/comment fail-safe NODE_ENV (ontbrekend → preview/noindex).
- `variant-a-edge/README.md`: build-contract gedocumenteerd (preview default noindex; `--production` voor live; fail-safe NODE_ENV).
- Tests: 29 → 39 (`node --test`, alle groen): productie-build zónder noindex/`_headers` mét viewport, preview-default ongewijzigd noindex, onveilige output-mappen geweigerd, slug-traversal geweigerd, NODE_ENV-ontbrekend → noindex + `?debug=1` 404, `/tokens.css`-guard blokkeert een interne veldwaarde (404) en laat schone CSS door, guard blokkeert een losse interne veldwaarde (ruw/geëscapet/genest) zónder false positives op placeholders, allowlist weigert `//`, `javascript:`, `..` en externe URL's.
### Governance-check
- Geen live-wissel: `live_variant: none` ongewijzigd; de 1-Live-regel is intact; geen DNS-mutatie. `basis-0/content` en de DTO/allowlist-structuur zijn ongewijzigd (alleen validatie toegevoegd). `node --test` (39 pass), `node scripts/validate-content.mjs`, `node scripts/validate-governance.mjs` en `node scripts/generate-tokens-css.mjs --check` geslaagd. Geen ruwe bron-, meta- of debug-JSON op publieke pagina's; `?debug=1` blijft noindex, achter auth, in een ingeklapt `<details>`-blok onderaan.
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — code-sync in deze PR (`build.mjs`/`server.mjs`/`guard.mjs`/`allowlist.mjs`/`render.mjs`/`serve.mjs` + tests; `basis-0/` ongewijzigd)
- [x] Variant B (WordPress) — n.v.t. in de template (standby, geen code)
- [x] Variant C (Next.js / App) — n.v.t. in de template (standby, geen code)
## [2026-11-28] - Ronde 15: MIDDEL-bundel uit beide audits — token-generator, validators, preview-server, neutraliteit (issue #14)
### auteur
- Vibe (bouwer, ronde 15), in opdracht van de projecteigenaar via issue #14 (MIDDEL-bundel uit de Antigravity- en Copilot-app-audits van 28-11-2026).
### reden
- Vier MIDDEL-bundels waren open: (1) token-generator/drift-check niet neutraal en niet herstelbaar, en het gedeelde `tokens.css` bevatte thematische Variant A-selectoren; (2) beide validators hadden verzwakkingen (substring-hostcompare, TLD-whitelist, geen fail-fast, geen slug/cta/visibility-controles in `tokens.json`); (3) de preview-server miste fail-closed auth bij een lege pass, timing-safe vergelijking, cache-headers en fail-fast `ctaKey`; (4) neutraliteit (leftover-merknaam in `MIGRATION.md`, hardcoded org-URL's) en expliciete klantkopie-stappen ontbraken.
### Gewijzigd
- `scripts/tokens-shared.mjs` (nieuw): gedeelde token-logica (`SECTIONS` incl. expliciete `breakpoints`-groep, kebab-naamgeving, `tokenEntries` op naam+waarde) voor generator én drift-check, zodat die nooit uiteenlopen.
- `scripts/generate-tokens-css.mjs`: hard-fail op onbekende groepen met duidelijke melding; `breakpoints` expliciet ondersteund en gedocumenteerd (MIGRATION.md Stap 2 / checklist Fase 3 eindigen nu in groene CI); een ontbrekende `tokens.css` is een lege basis (`--check` faalt met melding, regeneratie herstelt zonder voorgaand artefact); de output bevat uitsluitend `:root`-variabelen — de thematische sectie is verplaatst naar `variant-a-edge/src/theme.css` (nieuw), zodat Variant B/C geen Edge-layout erven. `basis-0/tokens/tokens.css` opnieuw gegenereerd (`:root`-only).
- `variant-a-edge/src/build.mjs` kopieert `theme.css` naar `dist/`; `src/render.mjs` linkt `/theme.css` en faalt fail-fast op een onbekende `ctaKey` (geen stille fallback naar `primary`); `src/server.mjs` serveert `/theme.css` door dezelfde leak-guard.
- `scripts/validate-content.mjs`: stopt bij de eerste fout met exit 1 (geen `ok` na een `fail`); drift-check op naam PLUS waarde (vangt een verdwenen variabele wier waarde dubbel voorkomt, bijv. `#ffffff`); `"visibility": "internal"` ook in `tokens.json` afgedwongen; unieke slugs; `cta.*.href` moet bestaan als slug in `pages[]`.
- `scripts/validate-governance.mjs`: hosts exactvergelijken (geen substring) — zowel frontmatter-`preview_url` als de URL-cel van STANDBY-rijen in de statustabel; generieke domeinvlagging (URL-hosts, kale IP's, gequoteerde hosts en prose — alles wat niet op `.example`/`.invalid` eindigt wordt gevlagd, incl. `.ai`/`.uk`/`.cloud`; bestandsextensies en code-identifiers uitgezonderd); statuswaarden genormaliseerd (`LIVE`/`live`, frontmatter én tabel); bij `live_variant != none` zijn `last_switch.approved_by`, `approval_ref` en `rollback_target` verplicht; de CHANGELOG-vrijstelling is bewust beperkt tot de vier historische placeholder-domeinen uit Ronde 1 en gedocumenteerd.
- `variant-a-edge/src/server.mjs`: `JSON.parse` van de bron binnen de `try` (kapotte `pages.json` → 404, nooit een hangend verzoek); auth alléén actief als `STAGING_USER` én `STAGING_PASS` gezet zijn — een lege pass is ongeldig → fail-closed 401; basic-auth vergelijking timing-safe via `node:crypto` (`timingSafeEqual` over sha256-hashes); `Cache-Control: private, no-store` + `Vary: Authorization` op auth-afhankelijke responses (401, debug, staging-pagina's/-assets); onbekende `ctaKey` → fail-fast 404.
- Neutraliteit: de leftover-merknaam in `MIGRATION.md` is vervangen door de AGENTS.md-termen (CrocoBuilder/Elementor/MCP-workflow); de 16 hardcoded org/repo-URL's in `docs/index.html` en de checklist-localStorage-key in `docs/checklist.html` zijn vervangen door DNS-neutrale placeholders (`[org]/[repo]`, `agency-starter-4layers-startchecklist-v1`); "Zo start je een klantkopie" in `README.md`, `docs/index.html` en Fase 1 van `docs/checklist.html` noemt nu expliciet het vervangen van org/repo-URL's en de CODEOWNERS-verwijzing.
- `.github/workflows/validate.yml`: extra CI-stap voor `scripts/test/`.
- Tests: 39 → 71 (`node --test`, alle groen): nieuwe `scripts/test/validators.test.mjs` (unit-tests voor de helpers + e2e-fixtures in een tijdelijk repo: breakpoints-recept groen, onbekende groep hard-fail, ontbrekende `tokens.css` regenereerbaar, drift op naam+waarde, dubbele slug, cta-href, visibility in `tokens.json`, exacte hostcompare, STANDBY-tabelrij, verplichte approver-velden, genormaliseerde status, generieke domeinvlagging incl. kale IP's, CHANGELOG-beperking) plus nieuwe server/build-tests (kapotte bron → 404, lege pass → fail-closed 401, timing-safe, cache/vary-headers, `/theme.css`, onbekende `ctaKey` → 404, `theme.css` in `dist/`).
### Governance-check
- Geen live-wissel: `live_variant: none` ongewijzigd; de 1-Live-regel is intact; geen DNS-mutatie. `basis-0/content` inhoudelijk ongewijzigd (alleen het gegenereerde `basis-0/tokens/tokens.css` is `:root`-only geworden). `node --test` (71 pass), `node scripts/validate-content.mjs`, `node scripts/validate-governance.mjs` en `node scripts/generate-tokens-css.mjs --check` geslaagd. Geen ruwe bron-, meta- of debug-JSON op publieke pagina's; `?debug=1` blijft noindex, achter auth, in een ingeklapt `<details>`-blok onderaan.
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — code-sync in deze PR (`server.mjs`/`render.mjs`/`build.mjs` + `src/theme.css` + tests; `basis-0/tokens/tokens.css` `:root`-only)
- [x] Variant B (WordPress) — documentatie-sync (README: gedeelde `tokens.css` is `:root`-only, geen Edge-layout-erfenis); in de template verder n.v.t. (standby, geen code)
- [x] Variant C (Next.js / App) — n.v.t. in de template (standby, geen code)
## [2026-11-28] - Ronde 15 (CI-fix): governance-scan skipte de eigen validator-tests niet (PR #15, CI-faal op 366b683)
### auteur
- Vibe (fixronde na CI-faal "Content & governance checks" op commit 366b683).
### reden
- `scripts/validate-governance.mjs` scant álle getrackte bestanden op resolverende domeinen; de in Ronde 15 toegevoegde `scripts/test/validators.test.mjs` bevat expres niet-neutrale domeinen en een kale IP als negatieve fixtures (o.a. een `.ai`-host, `echtdomein.nl`, `.cloud`/`.fr`/`.uk`-hosts en een camelCase-identifier), dus CI faalde op de DNS-neutraliteitscheck. CRLF-vs-LF is getoetst en géén oorzaak: de git-blobs zijn LF (`i/lf`), de Windows-working-tree is CRLF (`w/crlf`), maar de fout is byte-identiek in beide omgevingen (lokaal CRLF én in een LF-clone), en `generate-tokens-css.mjs --check` is in beide groen.
### Gewijzigd
- `scripts/validate-governance.mjs`: `scripts/test/validators.test.mjs` toegevoegd aan de SKIP-lijst — zelfde categorie als de validator zelf (bevat de domeinpatronen/negatieve fixtures expres). De e2e-fixtures in dat testbestand kopieerden `scripts/test/` al expres niet; nu scant ook de echte repo-scan het bestand niet meer.
### Governance-check
- Geen live-wissel: `live_variant: none` ongewijzigd; de 1-Live-regel is intact; geen DNS-mutatie. Alle CI-stappen lokaal in workflow-volgorde groen: `validate-content.mjs`, `generate-tokens-css.mjs --check`, `node --test "variant-a-edge/test/*.test.mjs"`, `variant-a-edge/src/build.mjs`, `node --test "scripts/test/*.test.mjs"`, ajv (draft2020) en `validate-governance.mjs`.
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — n.v.t. (alleen `scripts/` aangepast; geen variantcode geraakt)
- [x] Variant B (WordPress) — n.v.t. (standby, geen code)
- [x] Variant C (Next.js / App) — n.v.t. (standby, geen code)
## [2026-11-28] - Ronde 16: LAAG consistenty-sweep — docs-drift, governance-uitlijning, Pages CMS, taal (issue #16)
### auteur
- Vibe (bouwer, ronde 16), in opdracht van de projecteigenaar via issue #16 (LAAG-bevindingen 9 t/m 12 uit het Antigravity-auditrapport van 28-11-2026).
### reden
- Documentatie, governance-tekst en taal volledig uitlijnen, zodat de template als klantkopie zonder interne inconsistenties verkocht kan worden.
### Gewijzigd
- `docs/index.html`: sync-regel conform `STATUS.md` (Variant A synchroon t/m `cfbdd83`, tests `pass 2026-11-28` — 71 tests, Ronde 15); "enige gepubliceerde pagina/content" bijgewerkt (`docs/` publiceert nu twee pagina's: index + checklist); map-links naar `docs/` zijn `tree/main`; test-aantal in het variant-a-card naar 71; "styligt" → "stijgt".
- `docs/checklist.html`: Fase 6 Pages CMS conform de nieuwe AGENTS.md-definitie; "never" → "nooit"; "Styligt" → "Stijgt".
- `AGENTS.md`: sectie 1 definieert "Pages CMS (content-only)" (git-based CMS op GitHub + Cloudflare Pages; klant bewerkt uitsluitend content en media via e-mailinvite, geen tokens/structuur; opbouw en config bij de projecteigenaar; schema-validatie + CHANGELOG-plicht); Stap 2 noemt de CHANGELOG-eisen (auteur + sync-checkboxes); Stap 3 noemt de echte mapnamen (`variant-a-edge/`, `variant-c-app/`); Stap 4 noemt `last_switch.built_by`/`reviewed_by`.
- `CHANGELOG.md`: de tweede entry ("Starter-bestanden voor varianten") heeft alsnog een ### Sync-status-blok.
- `.github/pull_request_template.md`: extra vinkjes voor LIVE-sync met Basis 0, staging-debug-auth en readme-sync; `last_switch` nu inclusief `built_by`/`reviewed_by`.
- `variant-b-wordpress/README.md` en `variant-c-app/README.md`: "gebruikte" → "gebruikt".
### Governance-check
- Geen live-wissel: `live_variant: none` ongewijzigd; de 1-Live-regel is intact; geen DNS-mutatie. Alleen documentatie en tekst gewijzigd — `basis-0/content` en de code in `variant-a-edge/src` zijn inhoudelijk ongewijzigd. Alle CI-stappen lokaal in workflow-volgorde groen (validate-content, tokens --check, variant-a tests + build, scripts tests, ajv, validate-governance).
### Sync-status naar varianten
- [x] Variant A (Edge / Node-renderer) — documentatie-sync in deze PR (alleen docs/; geen code geraakt)
- [x] Variant B (WordPress) — documentatie-sync (README-taalfout)
- [x] Variant C (Next.js / App) — documentatie-sync (README-taalfout)
