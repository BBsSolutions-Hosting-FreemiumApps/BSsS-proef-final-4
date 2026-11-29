---
# Machine-leesbare status (schema versie 1) — houd dit blok synchroon met de tabel hieronder.
schema_version: 1
project: "BSsS-proef-final-4"
live_domain: "proef.bbss.pro"   # bestemming voor de LIVE-variant; echte live-host (subdomein van het eigenaarsdomein) — in de governance-allowlist als bewuste klantkopie-uitzondering
live_variant: a                        # none | a | b | c — maximaal 1 variant live (variant A sinds 29-11-2026)
last_switch:                           # verplicht in te vullen bij elke live-wissel
  date: "2026-11-29"                    # ISO 8601-datum van de wissel
  from_variant: null                   # vorige LIVE-variant (of null bij eerste livegang)
  to_variant: a                        # nieuwe LIVE-variant
  approved_by: "Ben TurnOK (projecteigenaar)"  # benoemde approver (naam/rol) die de wissel vooraf goedkeurde
  approval_ref: "issue 7 — routekeuze livegang op subdomein (29-11-2026)"  # verwijzing naar vastgelegde goedkeuring (PR/issue/log)
  rollback_target: "staging-deployment f36ea547 op bsss-proef-final-4.pages.dev (DNS-record verwijderen, status terug naar none/standby)"  # variant/artefact waarnaar bij falen wordt teruggezet
  built_by: "Vibe (regisseur, via GitHub API)"  # bouwer (agent of mens) die de PR/wissel heeft gebouwd
  reviewed_by: "Ben TurnOK (PR-keuring + squash-merge)"  # reviewer(s) van de PR (bijv. PR-reviewer + auditor)
variants:
  a:
    status: live                       # standby | live
    preview_url: "https://bsss-proef-final-4.pages.dev"  # Fase 4 staging (Cloudflare Pages, noindex); de staging-host staat in de governance-allowlist; de live-URL staat in live_domain (proef.bbss.pro)
    basis0_commit: "710071489dda46a4d57bd4e0e2c45c2080c65510"  # Ronde 2 (Fase 2) merge: proefpalet + proefcontent (PR #4, 28-11-2026)
    deploy_commit: "7dbdff768694cd715f75c5bf6c5465350df5658c" # Fase 5 live via Cloudflare Pages (main, PR #8 squash-merge); productie-deployment b951422f, custom domain proef.bbss.pro, healthcheck pass 2026-11-29
    test_status: "pass 2026-11-29 — healthcheck live: alle 7 pagina's/assets HTTP 200 en byte-identiek aan de lokale productie-build (md5-vergelijking op de productie-deployment), geen X-Robots-Tag en geen noindex-meta op live, directory-redirect contact/ OK; op proef.bbss.pro camoufleert Cloudflare het mailadres op de contactpagina (zone-feature e-mailbescherming, geen deployverschil); lokale suite 71 tests groen (28-11-2026)"  # live: proef.bbss.pro
  b:
    status: standby
    preview_url: "https://staging.bsss-proef-final-4.example"
    basis0_commit: null
    deploy_commit: null
    test_status: null
  c:
    status: standby
    preview_url: "https://c.bsss-proef-final-4.example"
    basis0_commit: null
    deploy_commit: null
    test_status: null
---

# Project Status — BSsS-proef-final-4

> Klantkopie-stand (BSsS-proef-final-4): variant A (Edge) is sinds 2026-11-29 `LIVE` op `https://proef.bbss.pro` (Fase 5, eerste livegang; goedgekeurd door de projecteigenaar — zie `last_switch`). De overige varianten staan op `STANDBY`; maximaal 1 live.

De YAML-frontmatter bovenaan is de **machine-leesbare bron** van de status; de tabel hieronder is de mens-leesbare weergave ervan. Invarianten: `live_variant` is hooguit één variant (`none` in de template); als `live_variant` een variant is, staat `variants.<id>.status` op `live` en alle overige op `standby`; een `STANDBY`-variant heeft nooit het hoofddomein als actieve URL. Houd frontmatter en tabel altijd synchroon — ze worden in één statuscommit bijgewerkt.

- **Live domein (bestemming voor de LIVE-variant):** `https://proef.bbss.pro` (echt subdomein van het eigenaarsdomein — live in deze proef; Cloudflare Pages)
- **Actieve LIVE-variant:** variant A (Edge) — live sinds 2026-11-29 (Fase 5; eerste livegang, statuscommit vóór DNS; goedgekeurd door de projecteigenaar, zie `last_switch`)
- **Laatste sync met Basis 0:** Variant A synchroon met de Ronde 2-merge (`7100714`, Fase 2: proefpalet + proefcontent, tests `pass 2026-11-28` — zie frontmatter); B en C: n.v.t. (klantkopie)

| Laag | Stack | Status | URL / Locatie |
| :--- | :--- | :--- | :--- |
| **Basis 0** | Figma + Tokens + Content | `BRON` | `/basis-0/` (intern) |
| **Variant A** | Edge / Node-renderer (statisch, geen dependencies) | `LIVE` | `https://proef.bbss.pro` (live — Cloudflare Pages; staging/preview: bsss-proef-final-4.pages.dev, noindex) |
| **Variant B** | WordPress + CrocoBuilder | `STANDBY` | `https://staging.bsss-proef-final-4.example` (staging-placeholder — het hoofddomein is bestemming, geen actieve status) |
| **Variant C** | Next.js / Sanity | `STANDBY` | `https://c.bsss-proef-final-4.example` (staging/preview-placeholder) |

## Kort wissel-overzicht (maximaal 1 variant LIVE — status altijd vóór DNS)
1. Controleer of de doelvariant synchroon loopt met `basis-0/` en `CHANGELOG.md`: `synchroon` = `variants.<id>.basis0_commit` is ingevuld en gelijk aan de commit van de doorgevoerde basis-0-wijziging, én er staat geen open sync-vinkje (`[ ]`) voor die variant in `CHANGELOG.md`.
2. Verkrijg voorafgaande goedkeuring van de benoemde approver en leg die vast (`last_switch.approved_by` + `approval_ref` — zie "Goedkeuring" hieronder en `AGENTS.md`, Stap 4).
3. Test op staging/preview: desktop/mobiel, links, formulieren, console-fouten — en controleer dat previewpagina's `noindex` zijn en geen ruwe bron-, meta- of debug-JSON tonen (zie `AGENTS.md`, Stap 5). Vul `variants.<id>.test_status` en `basis0_commit`/`deploy_commit`.
4. Werk `STATUS.md` bij in één statuscommit: de vorige `LIVE`-variant op `STANDBY` én de doelvariant op `LIVE` (frontmatter én tabel), plus `last_switch` volledig ingevuld inclusief `rollback_target` — atomair en altijd vóór de DNS-mutatie (er mag nooit meer dan één variant `LIVE` staan).
5. Zet pas daarna de DNS/Cloudflare-route om naar de doelvariant.
6. Verifieer de live-omgeving (healthcheck; geen meta-/debug-JSON op live). Bij falen: zet DNS én `STATUS.md` terug naar `rollback_target` (rollback) en leg dat vast in `CHANGELOG.md`.

## Goedkeuring (approver)
Een live-wissel of DNS-mutatie vereist altijd voorafgaande, vastgelegde goedkeuring van de **benoemde approver**: in deze klantkopie is dat de projecteigenaar (Ben TurnOK) — vastgelegd in de wissel van 2026-11-29 (zie `last_switch.approved_by` en `approval_ref`). Vastlegging gebeurt in de frontmatter (`last_switch.approved_by`, `approval_ref`) én in de wissel-entry in `CHANGELOG.md`. Zonder vastgelegde goedkeuring vindt geen DNS-mutatie plaats. Vul bij elke wissel ook `last_switch.built_by` en `last_switch.reviewed_by` in (bouwer en reviewer van de PR/wissel), zodat de inzet van agents machine-leesbaar vastligt — zie `AGENTS.md`, sectie 5.
