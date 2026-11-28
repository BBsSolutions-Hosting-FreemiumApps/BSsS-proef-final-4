---
# Machine-leesbare status (schema versie 1) — houd dit blok synchroon met de tabel hieronder.
schema_version: 1
project: "BSsS-proef-final-4"
live_domain: "www.bsss-proef-final-4.example"   # bestemming voor de LIVE-variant; DNS-neutrale placeholder, nooit actieve status van een STANDBY-variant
live_variant: none                     # none | a | b | c — maximaal 1 variant live (0 in de template)
last_switch:                           # verplicht in te vullen bij elke live-wissel
  date: null                           # ISO 8601-datum van de wissel
  from_variant: null                   # vorige LIVE-variant (of null bij eerste livegang)
  to_variant: null                     # nieuwe LIVE-variant
  approved_by: null                    # benoemde approver (naam/rol) die de wissel vooraf goedkeurde
  approval_ref: null                   # verwijzing naar vastgelegde goedkeuring (PR/issue/log)
  rollback_target: null                # variant/artefact waarnaar bij falen wordt teruggezet
  built_by: null                       # bouwer (agent of mens) die de PR/wissel heeft gebouwd
  reviewed_by: null                    # reviewer(s) van de PR (bijv. PR-reviewer + auditor)
variants:
  a:
    status: standby                    # standby | live
    preview_url: "https://bsss-proef-final-4.pages.dev"  # Fase 4 staging (Cloudflare Pages, noindex); de staging-host staat in de governance-allowlist
    basis0_commit: "710071489dda46a4d57bd4e0e2c45c2080c65510"  # Ronde 2 (Fase 2) merge: proefpalet + proefcontent (PR #4, 28-11-2026)
    deploy_commit: "7f42704ad7b6537bf8c865b750a62fa3361d026d" # Fase 4-staging via Cloudflare Pages (main); deployment f36ea547, healthcheck pass 2026-11-29
    test_status: "pass 2026-11-29 — healthcheck staging: alle 7 pagina's/assets HTTP 200 en byte-identiek aan de lokale build (md5-vergelijking), X-Robots-Tag: noindex aanwezig, links binnen de staging-host OK; lokale suite 71 tests groen (28-11-2026)"  # staging: bsss-proef-final-4.pages.dev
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

> Klantkopie-stand (BSsS-proef-final-4): nog **geen** variant `LIVE`. Gewenste route voor dit project: variant A (Edge). Bij de eerste livegang wordt exact **één** variant (A, B of C) aangewezen als `LIVE` — maximaal 1 live.

De YAML-frontmatter bovenaan is de **machine-leesbare bron** van de status; de tabel hieronder is de mens-leesbare weergave ervan. Invarianten: `live_variant` is hooguit één variant (`none` in de template); als `live_variant` een variant is, staat `variants.<id>.status` op `live` en alle overige op `standby`; een `STANDBY`-variant heeft nooit het hoofddomein als actieve URL. Houd frontmatter en tabel altijd synchroon — ze worden in één statuscommit bijgewerkt.

- **Live domein (bestemming voor de LIVE-variant):** `https://www.bsss-proef-final-4.example` (DNS-neutrale placeholder — proef zonder echt domein; te vervangen bij klantprovisioning)
- **Actieve LIVE-variant:** geen (klantkopie) — gewenste route: variant A (Edge); LIVE pas bij de eerste livegang (Fase 5, status altijd vóór DNS)
- **Laatste sync met Basis 0:** Variant A synchroon met de Ronde 2-merge (`7100714`, Fase 2: proefpalet + proefcontent, tests `pass 2026-11-28` — zie frontmatter); B en C: n.v.t. (klantkopie)

| Laag | Stack | Status | URL / Locatie |
| :--- | :--- | :--- | :--- |
| **Basis 0** | Figma + Tokens + Content | `BRON` | `/basis-0/` (intern) |
| **Variant A** | Edge / Node-renderer (statisch, geen dependencies) | `STANDBY` | `https://bsss-proef-final-4.pages.dev` (staging/preview — Cloudflare Pages, noindex) |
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
Een live-wissel of DNS-mutatie vereist altijd voorafgaande, vastgelegde goedkeuring van de **benoemde approver**: in de klantkopie de projecteigenaar/opdrachtgever (of een daarvoor aangestelde beheerder); in deze template is nog niemand benoemd (`approved_by: null`). Vastlegging gebeurt in de frontmatter (`last_switch.approved_by`, `approval_ref`) én in de wissel-entry in `CHANGELOG.md`. Zonder vastgelegde goedkeuring vindt geen DNS-mutatie plaats. Vul bij elke wissel ook `last_switch.built_by` en `last_switch.reviewed_by` in (bouwer en reviewer van de PR/wissel), zodat de inzet van agents machine-leesbaar vastligt — zie `AGENTS.md`, sectie 5.
