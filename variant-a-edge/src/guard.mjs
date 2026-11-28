// Harde blokkade vóór elke response/build: als interne bron-data in de output zit, gooit de guard
// en wordt de response geblokkeerd (server → 404, build → exit 1). Geen visueel verbergen, maar weigeren.
import { internalTopLevelKeys, PUBLIC_TOP_LEVEL_KEYS } from './allowlist.mjs';
import { escapeHtml } from './html.mjs';

// Verzamelt alle stringwaarden (diep, incl. arrays) uit een object — gebruikt als naalden
// voor de veldlek-check (elke interne veldwaarde wordt individueel gecheckt).
export const collectStringValues = (v, acc = []) => {
  if (typeof v === 'string') acc.push(v);
  else if (v !== null && typeof v === 'object') for (const x of Object.values(v)) collectStringValues(x, acc);
  return acc;
};

// Controleert een publieke payload (HTML of JSON-string) op lekken van interne bron-data.
// Elke naald wordt zowel ruw als HTML-geëscapet in de output gezocht (escapeHtml van de naald,
// NIET escapeHtml van de output — anders ontkoppelt escaping de aanhalingstekens juist en
// blijven geëscapete HTML-lekken onopgemerkt). Whitespace wordt genegeerd, zodat een
// pretty-printed (geformatteerde) JSON-lek óók wordt gevangen.
// Gooit een Error bij elk lek.
// Optioneel `allowValues`: extra strings die voor dit output-type legitiem zijn (gedeelde
// identifiers, bijv. de provenance-header van het gegenereerde tokens.css — zie server.mjs).
const squash = (s) => String(s).replace(/\s+/g, '');

export function assertNoInternalLeak(output, source, { allowValues = [] } = {}) {
  const problems = [];
  // Ruwe output én de geëscapete output als haystacks (beide whitespace-genormaliseerd)
  const haystacks = [squash(output), squash(escapeHtml(output))];
  // Een naald matcht als de ruwe OF de geëscapete vorm ervan in een haystack voorkomt
  const matches = (needle) => {
    const n = squash(needle);
    const e = squash(escapeHtml(needle));
    return haystacks.some((h) => h.includes(n) || h.includes(e));
  };

  // 1. Het classificatieveld zelf mag nooit als marker in output voorkomen (ruw of geëscapet)
  if (matches('"visibility"')) problems.push('output bevat "visibility"-marker');

  for (const key of internalTopLevelKeys(source)) {
    // 2. Interne key als JSON-sleutel (bijv. "meta":) mag niet voorkomen — ruwe en geëscapete vorm
    if (matches(`"${key}":`)) problems.push(`interne key "${key}" komt als JSON-sleutel voor`);

    // 3. De geserialiseerde interne key mag niet alszodanig lekken — robuust tegen
    //    geformatteerde (pretty-printed) JSON en per-veld geëscapete waarden
    const value = source[key];
    const serializedForms = [
      JSON.stringify(value),                                                        // compact
      JSON.stringify(value, null, 2),                                               // pretty-printed
      JSON.stringify(value, (k, v) => (typeof v === 'string' ? escapeHtml(v) : v)), // per-veld geëscapet
    ];
    if (serializedForms.some((s) => s.length > 2 && matches(s)))
      problems.push(`interne key "${key}" lekt als geserialiseerde JSON`);
  }

  // 4. Veldlek: élke losse stringwaarde uit een interne top-level key is óók een naald (ruw én
  //    geëscapet) — een waarde zonder key eromheen mag óók niet doorgaan. Uitzonderingen:
  //    gedeelde placeholders (bijv. [Klantnaam]), waarden die óók in de publieke whitelist
  //    voorkomen of als deel daarvan (gedeeld, dus geen intern lek), te korte waarden (< 4 tekens, bijv. "nl" —
  //    false-positive-gevoelig) en expliciete allowValues (gedeelde identifiers, zie server.mjs).
  const allowed = new Set(allowValues);
  const publicValuesArr = [];
  for (const key of PUBLIC_TOP_LEVEL_KEYS) if (key in source) collectStringValues(source[key], publicValuesArr);
  const publicValues = new Set(publicValuesArr);
  const PLACEHOLDER = /^\[[^\]]+\]$/;
  for (const key of internalTopLevelKeys(source)) {
    for (const value of collectStringValues(source[key])) {
      // Gedeelde waarden zijn géén lek: exact voorkomend in de publieke whitelist, óf als
      // deel van een publieke waarde (in de template was meta.brandName een placeholder als
      // [Klantnaam]; in een klantkopie is het de echte klantnaam, die ook in de publieke
      // paginatitels staat).
      if (
        value.length < 4 ||
        PLACEHOLDER.test(value) ||
        publicValues.has(value) ||
        allowed.has(value) ||
        [...publicValues].some((pv) => pv.includes(value))
      )
        continue;
      if (matches(value)) problems.push(`interne veldwaarde uit "${key}" lekt los in de output`);
    }
  }

  if (problems.length) throw new Error(`INTERNAL LEAK geblokkeerd: ${problems.join('; ')}`);
}
