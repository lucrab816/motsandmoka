const languages = { fr: "法语", it: "意大利语", de: "德语", es: "西班牙语" };
const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
// Hide A2 if a stale engine or mismatched cached vocabulary policy arrives.
const spanishA2Available = typeof spanishA2CardReady === "function" &&
  typeof spanishA2Cards !== "undefined" && spanishA2Cards.length === 1602 &&
  typeof spanishA2Reviewed !== "undefined" && spanishA2Reviewed.cardIds?.length === 1602 &&
  spanishA2Reviewed.blockedPairs?.length === 137 && spanishA2Reviewed.clozeBlockedPairs?.length === 1204 &&
  new Set(spanishA2Cards.map(row => row.candidate_id)).size === 1602 &&
  spanishA2Cards.every(row => spanishA2CardReady({id: row.candidate_id, level: row.level, language: "es", independentSpanishA2: true}));
const spanishB2Available = typeof spanishB2CardReady === "function" &&
  typeof spanishB2Cards !== "undefined" && spanishB2Cards.length === 1511 &&
  typeof spanishB2Reviewed !== "undefined" && spanishB2Reviewed.cardIds?.length === 1511 &&
  spanishB2Reviewed.pairs?.length === 357 && new Set(spanishB2Reviewed.cardIds).size === 1511 &&
  new Set(spanishB2Cards.map(row => row.candidate_id)).size === 1511 &&
  spanishB2Cards.every(row => spanishB2CardReady({id: row.candidate_id, level: row.level, language: "es", independentSpanishB2: true}));
const spanishC1Available = typeof spanishC1CardReady === "function" &&
  typeof spanishC1Cards !== "undefined" && spanishC1Cards.length === 710 &&
  typeof spanishC1Reviewed !== "undefined" && spanishC1Reviewed.ids.length === 710 &&
  spanishC1Reviewed.pairs.length === 400 &&
  new Set(spanishC1Cards.map(row => row.candidate_id)).size === 710 &&
  spanishC1Cards.every(row => spanishC1CardReady({id: row.candidate_id, level: row.level, language: "es", independentSpanishC1: true}));
const spanishC2Available = typeof spanishC2CardReady === "function" &&
  typeof spanishC2Cards !== "undefined" && spanishC2Cards.length === 447 &&
  typeof spanishC2Reviewed !== "undefined" && spanishC2Reviewed.ids.length === 447 &&
  spanishC2Reviewed.pairs.length === 220 &&
  new Set(spanishC2Cards.map(row => row.candidate_id)).size === 447 &&
  spanishC2Cards.every(row => spanishC2CardReady({id: row.candidate_id, level: row.level, language: "es", independentSpanishC2: true}));
const germanA1A2Available = typeof germanA1A2Ready === "function" && germanA1A2Ready();
const germanB1B2Available = germanA1A2Available && typeof germanB1B2Ready === "function" && germanB1B2Ready();
// G1 v1.3: stable-ID level metadata only for the already reviewed A/B cohort.
// Original card payloads and G2 ID/risk policies are unchanged; absent data or
// a mismatched release leaves the previous approved grouping in place.
const germanG1V13Moves = new Map([["de-mm-001037",["A2","A1"]],["de-mm-001038",["A2","A1"]],["de-mm-001040",["A2","A1"]],["de-mm-001041",["A2","A1"]],["de-mm-001042",["A2","A1"]],["de-mm-001129",["A2","B1"]],["de-mm-001143",["A2","B1"]],["de-mm-003305",["A2","B1"]],["de-mm-003370",["A2","A1"]],["de-mm-003829",["A2","B1"]],["de-mm-003830",["A2","B1"]],["de-mm-001335",["B1","A2"]],["de-mm-001361",["B1","A2"]],["de-mm-001373",["B1","A2"]],["de-mm-001405",["B1","A2"]],["de-mm-001406",["B1","A2"]],["de-mm-001407",["B1","A2"]],["de-mm-001543",["B1","A2"]],["de-mm-004381",["B1","A2"]],["de-mm-004408",["B1","A2"]],["de-mm-004432",["B1","A2"]],["de-mm-004441",["B1","A2"]],["de-mm-004501",["B1","A2"]],["de-mm-004510",["B1","A2"]],["de-mm-004553",["B1","A2"]],["de-mm-004557",["B1","A2"]],["de-mm-004682",["B1","A2"]],["de-mm-004689",["B1","A2"]],["de-mm-004690",["B1","A2"]],["de-mm-001783",["B2","B1"]],["de-mm-001786",["B2","B1"]],["de-mm-001787",["B2","B1"]],["de-mm-001832",["B2","B1"]],["de-mm-001889",["B2","B1"]],["de-mm-001897",["B2","B1"]],["de-mm-001900",["B2","B1"]],["de-mm-001962",["B2","B1"]],["de-mm-002016",["B2","B1"]],["de-mm-002022",["B2","B1"]],["de-mm-002056",["B2","B1"]],["de-mm-002116",["B2","B1"]],["de-mm-002158",["B2","B1"]],["de-mm-004293",["B2","B1"]],["de-mm-004366",["B2","B1"]]]);
function germanG1V13Ready() {
  if (!germanB1B2Available || germanG1V13Moves.size !== 44) return false;
  const rows = [...germanA1A2Release.cards, ...germanB1B2Review.cards];
  const ids = new Map(rows.map(row => [row.candidate_id, row]));
  if (rows.length !== 4499 || ids.size !== 4499 ||
      [...germanG1V13Moves].some(([id, [from, to]]) => ids.get(id)?.level !== from || from === to ||
        !["A1", "A2", "B1", "B2"].includes(to))) return false;
  const counts = { A1: 0, A2: 0, B1: 0, B2: 0 };
  for (const row of rows) counts[germanG1V13Moves.get(row.candidate_id)?.[1] ?? row.level]++;
  return counts.A1 === 938 && counts.A2 === 1189 && counts.B1 === 1094 && counts.B2 === 1278;
}
const germanG1V13Active = germanG1V13Ready() && new URLSearchParams(location.search).get("de-relevel") !== "off";
const germanG1V13ScopeSuffix = "/g1-v13";


const germanAdvancedAvailable = germanB1B2Available && typeof germanAdvancedReady === "function" && germanAdvancedReady();
const courseLevels = { fr: levels, it: levels, de: germanA1A2Available ? ["A1", "A2", ...(germanB1B2Available ? ["B1", "B2"] : []), ...(germanAdvancedAvailable ? ["C1", "C2"] : [])] : ["A1"], es: ["A1", ...(spanishA2Available ? ["A2"] : []), "B1", ...(spanishB2Available ? ["B2"] : []), ...(spanishC1Available ? ["C1"] : []), ...(spanishC2Available ? ["C2"] : [])] };
const speechLocales = { fr: "fr-FR", it: "it-IT", de: "de-DE", es: "es-ES" };
const uiText = MokaLocale.t;
const interfaceLocaleToggle = document.querySelector("#interface-locale-toggle");
const interfaceLocaleOptions = document.querySelector("#interface-locale-options");
const interfaceLocaleButtons = [...interfaceLocaleOptions.querySelectorAll("button[data-interface-locale]")];
const navigation = document.querySelector("#navigation");
const settings = document.querySelector("#settings");
const settingsDialog = document.querySelector("#settings-dialog");
const languageButton = document.querySelector("#quick-language");
const languageSelect = document.querySelector("#language-select");
const currentLanguage = document.querySelector("#current-language");
const view = document.querySelector("#view");
const languageSwitchLabels = { fr: "français🇫🇷", it: "italiano🇮🇹", de: "Deutsch🇩🇪", es: "español🇪🇸" };
const storageKey = "parole-local-v1";
let activeStorageKey = storageKey;
const defaults = {
  language: "fr",
  levels: { fr: "A2", it: "A2", de: "A1", es: "A1" },
  dailyGoal: learningRules.unitSize,
  meaningLocale: "zh",
  learningSessions: {},
  learningPending: {},
  setupComplete: false,
  history: {},
  custom: [],
  classroomProgress: {}
};
let storageError = false;
let state = structuredClone(defaults);
function restoreStudyState(saved) {
  return { ...structuredClone(defaults), ...saved, meaningLocale: MokaLocale.get(),
    levels: { ...defaults.levels, ...saved?.levels,
      de: courseLevels.de.includes(saved?.levels?.de) ? saved.levels.de : "A1",
      es: courseLevels.es.includes(saved?.levels?.es) ? saved.levels.es : "A1" } };
}
try {
  state = restoreStudyState(JSON.parse(localStorage.getItem(storageKey)));
} catch {
  storageError = true;
}

const originalCards = Object.entries(decks).flatMap(([language, groups]) =>
  Object.entries(groups).filter(([level]) => language !== "de" || level !== "C2").flatMap(([level, rows]) =>
    rows.map(([term, zh, en, sentence, exampleZh, exampleEn, picture, source, ipa], index) =>
      ({ id: [language, level, index].join("-"), language, level, term, zh, en, sentence, exampleZh, exampleEn, picture, source, ipa }))
  )
);
function vocabularyCard(card, id, source, language) {
  return {
    id,
    source,
    language,
    lemma: card.lemma,
    pos: card.pos,
    level: card.level,
    term: card.term,
    gender: { m: "阳性", f: "阴性", n: "中性", "m/f": "阴性或阳性", "f/m": "阴性或阳性", m_or_f: "阴性或阳性" }[card.gender],
    ipa: card.ipa,
    zh: card.meaningZh,
    en: card.meaningEn,
    sentence: card.cloze,
    clozeAnswer: card.clozeAnswer,
    exampleZh: card.exampleZh,
    exampleEn: card.exampleEn,
    note: card.note
  };
}
const vocabularyCards = [
  ...importedKellyCards.map(card => vocabularyCard(card, `it-kelly-${card.sourceRow}`, "KELLY", "it")),
  ...importedItalianAdvancedCards.map(card => ({
    ...vocabularyCard(card, card.id, card.source, "it"),
    sourceLevel: card.sourceLevel ?? (card.source === "KELLY" ? card.level : ""),
    suggestedLevel: card.suggestedLevel ?? card.level
  })),
  ...italianSupplement.map(card => ({
    ...card, ...vocabularyCard(card, card.id, "KELLY", "it")
  })),
  ...importedFrenchA2Cards.map(card => vocabularyCard(card, `fr-flelex-${card.sourceRow}`, "FLELex", "fr")),
  // La jupe already has an A2 card. Keep its level and study history.
  ...importedFrenchB1Cards.filter(card => card.sourceRow !== 7241).map(card => {
    const { sourceRow, example } = card;
    return { ...vocabularyCard(card, `fr-flelex-${sourceRow}`, "FLELex", "fr"), sourceRow, example };
  })
];
function vocabularyKey(card) {
  return [card.source, card.language, card.level, card.term.toLowerCase().replace(/’/g, "'")].join("/");
}
const vocabularyByTerm = new Map();
for (const card of vocabularyCards) {
  const key = vocabularyKey(card);
  vocabularyByTerm.set(key, vocabularyByTerm.has(key) ? null : card);
}
const replacedVocabularyIds = new Set();
const builtIn = originalCards.map(card => {
  // The original label card and the reviewed noun share the same meaning.
  if (card.id === "fr-B1-4") {
    const replacement = vocabularyCards.find(candidate => candidate.id === "fr-flelex-14151");
    replacedVocabularyIds.add(replacement.id);
    return { ...card, ...replacement, id: card.id };
  }
  if (!card.source) return card;
  // The original molto card teaches the adverb, which shares its spelling with the pronoun.
  const replacement = card.id === "it-A1-4"
    ? vocabularyCards.find(candidate => candidate.id === "it-kelly-70")
    : vocabularyByTerm.get(vocabularyKey(card));
  if (!replacement || replacedVocabularyIds.has(replacement.id)) return card;
  replacedVocabularyIds.add(replacement.id);
  return { ...card, ...replacement, id: card.id };
}).concat(vocabularyCards.filter(card => !replacedVocabularyIds.has(card.id)), classroomVocabularyCards, frenchLessonCards);
builtIn.push(...independentFrenchA1V4, ...independentFrenchA2V03, ...independentFrenchB1R2);
builtIn.push(...independentFrenchB2R1, ...independentFrenchG2Cards);
function spanishA1DisplayTerm(row) {
  if (row.pos !== "noun" || !["m", "f"].includes(row.gender) ||
      /^(?:el|la|los|las) /iu.test(row.term)) return row.term;
  const feminine = row.gender === "f";
  // This frozen level has three feminine entries with stressed initial a/ha.
  const stressedA = /^(?:agua|hambre)(?:$| )/u.test(row.term);
  const article = row.number === "pl" ? (feminine ? "las" : "los")
    : feminine && !stressedA ? "la" : "el";
  return article + " " + row.term;
}
const independentSpanishA1 = (typeof spanishA1Release === "undefined" ? [] : spanishA1Release.cards).map(row => ({
  ...vocabularyCard(row, row.candidate_id, "Mots & Moka", "es"),
  independentSpanishA1: true,
  term: spanishA1DisplayTerm(row),
  pos: ({pronominal_verb: "verb", proper_noun: "proper", verbal_expression: "phrase",
    contraction: "preposition"})[row.pos] ?? row.pos,
  ipa: row.ipa.replace(/^\/(.*)\/$/u, "$1"),
  example: row.example,
  number: row.number
}));
builtIn.push(...independentSpanishA1);
const independentSpanishB1 = (typeof spanishB1Cards === "undefined" ? [] : spanishB1Cards).map(row => ({
  ...vocabularyCard(row, row.candidate_id, "Mots & Moka", "es"),
  independentSpanishB1: true,
  term: spanishA1DisplayTerm(row),
  pos: ({pronominal_verb: "verb", expression: "phrase"})[row.pos] ?? row.pos,
  ipa: row.ipa.replace(/^\/(.*)\/$/u, "$1"),
  example: row.example,
  number: row.number
})).filter(spanishB1CardReady);
builtIn.push(...independentSpanishB1);
const independentSpanishA2 = (spanishA2Available ? spanishA2Cards : []).map(row => ({
  ...vocabularyCard(row, row.candidate_id, "Mots & Moka", "es"),
  independentSpanishA2: true,
  term: spanishA1DisplayTerm(row),
  pos: ({pronominal_verb: "verb", expression: "phrase"})[row.pos] ?? row.pos,
  ipa: row.ipa.replace(/^\/(.*)\/$/u, "$1"),
  example: row.example,
  number: row.number
}));
builtIn.push(...independentSpanishA2);
const independentSpanishB2 = (spanishB2Available ? spanishB2Cards : []).map(row => ({
  ...vocabularyCard(row, row.candidate_id, "Mots & Moka", "es"),
  independentSpanishB2: true,
  term: spanishA1DisplayTerm(row),
  pos: ({pronominal_verb: "verb", expression: "phrase"})[row.pos] ?? row.pos,
  ipa: row.ipa.replace(/^\/(.*)\/$/u, "$1"),
  example: row.example,
  number: row.number
}));
builtIn.push(...independentSpanishB2);
const independentSpanishC1 = (spanishC1Available ? spanishC1Cards : []).map(row => ({
  ...vocabularyCard(row, row.candidate_id, "Mots & Moka", "es"),
  independentSpanishC1: true,
  term: spanishA1DisplayTerm(row),
  pos: ({pronominal_verb: "verb", expression: "phrase"})[row.pos] ?? row.pos,
  ipa: row.ipa.replace(/^\/(.*)\/$/u, "$1"),
  example: row.example,
  number: row.number
}));
builtIn.push(...independentSpanishC1);
const independentSpanishC2 = (spanishC2Available ? spanishC2Cards : []).map(row => ({
  ...vocabularyCard(row, row.candidate_id, "Mots & Moka", "es"),
  independentSpanishC2: true,
  term: spanishA1DisplayTerm(row),
  pos: ({pronominal_verb: "verb", expression: "phrase"})[row.pos] ?? row.pos,
  ipa: row.ipa.replace(/^\/(.*)\/$/u, "$1"),
  example: row.example,
  number: row.number
}));
builtIn.push(...independentSpanishC2);
const spanishC1OpenAnswerArchive = [...independentSpanishA1, ...independentSpanishA2, ...independentSpanishB1, ...independentSpanishB2, ...independentSpanishC1];
const spanishC2OpenAnswerArchive = [...spanishC1OpenAnswerArchive, ...independentSpanishC2];
const spanishB2OpenAnswerArchive = [...independentSpanishA1, ...independentSpanishA2, ...independentSpanishB1, ...independentSpanishB2];

const independentItalianAdvanced = (typeof italianAdvancedReviewed === "undefined" ? [] : italianAdvancedReviewed.cards).map(row => ({
  ...vocabularyCard(row, row.candidate_id, "Mots & Moka", "it"),
  independentItalianAdvanced: true,
  pos: row.pos === "construction" ? "phrase" : row.pos,
  ipa: row.ipa.replace(/^\/(.*)\/$/u, "$1"),
  example: row.example,
  number: row.number
}));
builtIn.push(...independentItalianAdvanced);
const frenchAdvancedQuizArchive = [...independentFrenchB2R1, ...independentFrenchG2Cards];
function frenchG2Unavailable(card) {
  return Boolean(card?.frenchG2Hold || frenchG2InactiveIds.has(card?.id) || (card?.independentFrenchG2 && !independentFrenchG2Enabled));
}
function legacyFrenchG2(card) {
  return independentFrenchG2Enabled && card.language === "fr" && ["C1", "C2"].includes(card.level) &&
    !card.custom && !card.independentFrenchG2 && card.source !== "课堂词汇" && !card.id.startsWith("fr-classroom-");
}
// Internal G1: only change deck membership; keep all persisted IDs untouched.
const italianG1Archive = new Set();
const italianG1PreviousLevels = new Map();
if (typeof italianG1Internal !== "undefined") {
  for (const card of builtIn) {
    if (card.language !== "it" || !Object.hasOwn(italianG1Internal, card.id)) continue;
    const target = italianG1Internal[card.id];
    // Retain both saved identities; only the canonical B2 card can be newly introduced.
    if (card.id === "it-kelly-735") card.pos = "conj";
    if (target === null) italianG1Archive.add(card.id);
    else {
      italianG1PreviousLevels.set(card.id, card.level);
      card.level = target;
    }
  }
}
const independentGermanA1A2 = [...(germanA1A2Available ? germanA1A2Release.cards : []), ...(germanB1B2Available ? germanB1B2Review.cards : []), ...(germanAdvancedAvailable ? germanAdvancedPolicy.cards : [])].map(row => ({
  ...vocabularyCard(row, row.candidate_id, "Mots & Moka", "de"),
  level: germanG1V13Active ? germanG1V13Moves.get(row.candidate_id)?.[1] ?? row.level : row.level,
  independentGermanA1A2: true,
  ipa: row.ipa.replace(/^\/(.*)\/$/u, "$1"),
  example: row.example,
  number: row.number
}));
builtIn.push(...independentGermanA1A2);
const builtInById = new Map(builtIn.map(card => [card.id, card]));

// French approved historical equivalence: Vocabulary presentation only.
// Persisted history, review/learn/practice units and sync keys remain untouched.
const frLegacyApprovedAliases = Object.freeze({"fr-A2-14":{"id":"fr-independent-b1-0352","oldLevel":"A2","newLevel":"B1"},"fr-A2-15":{"id":"fr-mm-347627a21a8b5d0dae4fcd1722bbef27","oldLevel":"A2","newLevel":"A2"},"fr-A2-17":{"id":"fr-mm-8a73b731c64450a39333b41295a7bf8b","oldLevel":"A2","newLevel":"A2"},"fr-A2-20":{"id":"fr-mm-ba3d1f1f196251c2be36ab5e52006d96","oldLevel":"A2","newLevel":"A2"},"fr-A2-21":{"id":"fr-mm-4dd38b40c26554e7aa66a7d1d8f59e14","oldLevel":"A2","newLevel":"A2"},"fr-A2-22":{"id":"fr-independent-b1-0330","oldLevel":"A2","newLevel":"B1"},"fr-A2-26":{"id":"fr-mm-be758b6935d558eeb62916fd4b53525d","oldLevel":"A2","newLevel":"A2"},"fr-A2-30":{"id":"fr-mm-5744c152b3a05562a47227fffb637172","oldLevel":"A2","newLevel":"A2"},"fr-A2-31":{"id":"fr-mm-ee7fa3b4db17504ab76fb72b53ed50a1","oldLevel":"A2","newLevel":"A2"},"fr-A2-33":{"id":"fr-mm-524539f6b0fc5ec2b9570f0f5e9ce5f5","oldLevel":"A2","newLevel":"A1"},"fr-A2-34":{"id":"fr-mm-3996c36d883b5231b3d4ab91ba6d9a1d","oldLevel":"A2","newLevel":"A1"},"fr-A2-36":{"id":"fr-mm-b44d4f5f822a5b419378b3a9a8e561d4","oldLevel":"A2","newLevel":"A2"},"fr-A2-37":{"id":"fr-mm-b2473e23fe145e5780e829be24df0970","oldLevel":"A2","newLevel":"A1"},"fr-A2-38":{"id":"fr-mm-b38ca7d2c5c4551eb621a1ee721cf5fa","oldLevel":"A2","newLevel":"A1"},"fr-A2-39":{"id":"fr-mm-15ceff4d3e935f6e83c26e6f6723f9ed","oldLevel":"A2","newLevel":"A1"},"fr-A2-41":{"id":"fr-mm-6b93e8787f9b5b65a0f41d4b8ede7d72","oldLevel":"A2","newLevel":"A1"},"fr-A2-42":{"id":"fr-mm-1ff9caba68955adeb7e18c5da8fc55f0","oldLevel":"A2","newLevel":"A1"},"fr-B1-4":{"id":"fr-mm-cdd29aba888a5342a49eeb5175d46c25","oldLevel":"B1","newLevel":"A2"},"fr-flelex-93":{"id":"fr-independent-b1-0505","oldLevel":"A2","newLevel":"B1"},"fr-flelex-95":{"id":"fr-independent-b1-0687","oldLevel":"A2","newLevel":"B1"},"fr-flelex-152":{"id":"fr-independent-v02-b1-0492","oldLevel":"A2","newLevel":"B1"},"fr-flelex-161":{"id":"fr-independent-b1-0156","oldLevel":"A2","newLevel":"B1"},"fr-flelex-163":{"id":"fr-independent-b1-0436","oldLevel":"A2","newLevel":"B1"},"fr-flelex-169":{"id":"fr-independent-v02-b1-0129","oldLevel":"A2","newLevel":"B1"},"fr-flelex-171":{"id":"fr-mm-be903c472bfd5aefa327c04b365877db","oldLevel":"A2","newLevel":"A1"},"fr-flelex-396":{"id":"fr-mm-01a079795d565af9832d11758d3175d6","oldLevel":"A2","newLevel":"A2"},"fr-flelex-462":{"id":"fr-mm-06542ab7baed5ffa809141685ee2f611","oldLevel":"A2","newLevel":"A2"},"fr-flelex-840":{"id":"fr-mm-5905430bf6bc5e67a1f7d55867283294","oldLevel":"A2","newLevel":"A2"},"fr-flelex-1117":{"id":"fr-independent-b1-0690","oldLevel":"A2","newLevel":"B1"},"fr-flelex-1532":{"id":"fr-mm-fc8ff9d0c7d65ef0a196e90dd57e1163","oldLevel":"A2","newLevel":"A1"},"fr-flelex-1555":{"id":"fr-mm-e21af2aabeed56c385448998e0fe5201","oldLevel":"A2","newLevel":"A1"},"fr-flelex-1597":{"id":"fr-mm-8686d971362152b091a9783861e472bf","oldLevel":"A2","newLevel":"A1"},"fr-flelex-1763":{"id":"fr-mm-d90da65474b054baa92e132d79d1c07f","oldLevel":"A2","newLevel":"A2"},"fr-flelex-1858":{"id":"fr-mm-efee6ff0944959a7a613d0c577886e27","oldLevel":"A2","newLevel":"A2"},"fr-flelex-1919":{"id":"fr-independent-b1-0553","oldLevel":"A2","newLevel":"B1"},"fr-flelex-1943":{"id":"fr-mm-e51d95f41785577698864daed2a04fd1","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2022":{"id":"fr-independent-v02-b1-0146","oldLevel":"A2","newLevel":"B1"},"fr-flelex-2056":{"id":"fr-mm-1d9f6165603352f398ee899bdf73dc82","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2106":{"id":"fr-mm-25fd785053855c1eab92794d6e6431e8","oldLevel":"A2","newLevel":"A1"},"fr-flelex-2139":{"id":"fr-independent-b1-0451","oldLevel":"A2","newLevel":"B1"},"fr-flelex-2309":{"id":"fr-mm-1a115d9b09d05d43a49da59732479361","oldLevel":"A2","newLevel":"A1"},"fr-flelex-2392":{"id":"fr-independent-b1-0557","oldLevel":"A2","newLevel":"B1"},"fr-flelex-2446":{"id":"fr-independent-v02-b1-0016","oldLevel":"A2","newLevel":"B1"},"fr-flelex-2667":{"id":"fr-independent-b1-0134","oldLevel":"A2","newLevel":"B1"},"fr-flelex-2811":{"id":"fr-independent-b1-0623","oldLevel":"A2","newLevel":"B1"},"fr-flelex-2830":{"id":"fr-mm-8a61d0885b7b5cc3bdade6225e2cba6a","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2836":{"id":"fr-mm-e463472b8cc953cba1a7b8ff02952c62","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2852":{"id":"fr-independent-b1-0647","oldLevel":"A2","newLevel":"B1"},"fr-flelex-2859":{"id":"fr-mm-7a43c6291b785994bc8d0e0180cf89b7","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2880":{"id":"fr-mm-0b68c7c433585d618127c7cd89bbabe1","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2895":{"id":"fr-mm-4e8fa92eb3f95e0e8f6b65ec9fb278ca","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2912":{"id":"fr-mm-a349826ccab45784adcc0598fa7db07f","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2946":{"id":"fr-mm-c03d08f371135d399c94fd5f6d95e912","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2957":{"id":"fr-mm-3636e081939255a39a869bc17af91d9a","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2985":{"id":"fr-independent-b1-0626","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3024":{"id":"fr-independent-b1-0199","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3112":{"id":"fr-independent-b1-0627","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3123":{"id":"fr-mm-68af1b6a3034584f92e91c68b4cf9703","oldLevel":"A2","newLevel":"A2"},"fr-flelex-3176":{"id":"fr-mm-7c2c997bfb265a11a785c1e1dbedd2fa","oldLevel":"A2","newLevel":"A1"},"fr-flelex-3187":{"id":"fr-mm-f7910494725f555e838e7d8d60c0391e","oldLevel":"A2","newLevel":"A2"},"fr-flelex-3290":{"id":"fr-independent-b1-0341","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3410":{"id":"fr-mm-f81b4bae5cb454afbb607a58f31256e7","oldLevel":"A2","newLevel":"A1"},"fr-flelex-3411":{"id":"fr-mm-19a2ea2597805a1e9c54d4f39456cc54","oldLevel":"A2","newLevel":"A1"},"fr-flelex-3470":{"id":"fr-independent-b1-0279","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3579":{"id":"fr-mm-64f4529599555ad4ad5db090396bb43d","oldLevel":"A2","newLevel":"A1"},"fr-flelex-3685":{"id":"fr-independent-v02-b1-0339","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3734":{"id":"fr-mm-e227b87140e7585aac9e78a2da26abbe","oldLevel":"A2","newLevel":"A2"},"fr-flelex-3779":{"id":"fr-independent-b1-0654","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3847":{"id":"fr-independent-v02-b1-0228","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3882":{"id":"fr-mm-77f95fb29b74530fa37e38ea7a871d26","oldLevel":"A2","newLevel":"A1"},"fr-flelex-4125":{"id":"fr-mm-8003c41fcd835db7a49d5a5390a346ab","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4275":{"id":"fr-mm-b3a12dca8b475f2d800562784cb54344","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4306":{"id":"fr-independent-b1-0633","oldLevel":"A2","newLevel":"B1"},"fr-flelex-4331":{"id":"fr-mm-3132beb85d5e5021968cee6ba4dcf5c8","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4466":{"id":"fr-independent-v02-b1-0156","oldLevel":"A2","newLevel":"B1"},"fr-flelex-4467":{"id":"fr-independent-b1-0518","oldLevel":"A2","newLevel":"B1"},"fr-flelex-4574":{"id":"fr-mm-33bc7c838cfe55b59e70c7e946eeeaf2","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4684":{"id":"fr-mm-9994b95320c753c8a420a5681447024a","oldLevel":"A2","newLevel":"A1"},"fr-flelex-4695":{"id":"fr-independent-v02-b1-0242","oldLevel":"A2","newLevel":"B1"},"fr-flelex-4807":{"id":"fr-mm-bc2fcc0529ca5352877ef77f24418d7d","oldLevel":"A2","newLevel":"A1"},"fr-flelex-4997":{"id":"fr-independent-v02-b1-0008","oldLevel":"A2","newLevel":"B1"},"fr-flelex-5372":{"id":"fr-mm-02de7b3cdaf758619c48f9b0378aaddb","oldLevel":"A2","newLevel":"A2"},"fr-flelex-5695":{"id":"fr-mm-1fa570ee28665fdea3233989b3a25c97","oldLevel":"A2","newLevel":"A2"},"fr-flelex-5842":{"id":"fr-independent-b1-0381","oldLevel":"A2","newLevel":"B1"},"fr-flelex-6121":{"id":"fr-mm-59b60e85584b50d1b1bd74343427e6f7","oldLevel":"A2","newLevel":"A1"},"fr-flelex-6222":{"id":"fr-mm-fe9ba05d43d4568ebde8ef65146a9058","oldLevel":"A2","newLevel":"A2"},"fr-flelex-6280":{"id":"fr-independent-v02-b1-0341","oldLevel":"A2","newLevel":"B1"},"fr-flelex-6347":{"id":"fr-independent-b1-0005","oldLevel":"A2","newLevel":"B1"},"fr-flelex-6384":{"id":"fr-independent-v02-b1-0412","oldLevel":"A2","newLevel":"B1"},"fr-flelex-7195":{"id":"fr-mm-ac453727c732506db7910a861ebea68f","oldLevel":"A2","newLevel":"A1"},"fr-flelex-7404":{"id":"fr-mm-b046c915c11a5d598d7b1de01c6382d3","oldLevel":"A2","newLevel":"A1"},"fr-flelex-7512":{"id":"fr-mm-1f0c038e786a5558a170c585c647a7bc","oldLevel":"A2","newLevel":"A2"},"fr-flelex-7520":{"id":"fr-independent-b1-0355","oldLevel":"A2","newLevel":"B1"},"fr-flelex-7558":{"id":"fr-mm-18094e24349e512bb5443cfd0697d05d","oldLevel":"A2","newLevel":"A2"},"fr-flelex-7563":{"id":"fr-mm-a8f25ef53bc353e4ab96a1be670d203a","oldLevel":"A2","newLevel":"A1"},"fr-flelex-7591":{"id":"fr-mm-d44c66c40fba54ff995a67ecffd9f236","oldLevel":"A2","newLevel":"A1"},"fr-flelex-7633":{"id":"fr-mm-8caa4fccdba1503fa5d35cbe000e60dc","oldLevel":"A2","newLevel":"A1"},"fr-flelex-8212":{"id":"fr-mm-acf4b132f353565997e9390f6f37f44a","oldLevel":"A2","newLevel":"A1"},"fr-flelex-8238":{"id":"fr-mm-153e8444dd4257b4b76a7c9ff1768b92","oldLevel":"A2","newLevel":"A1"},"fr-flelex-8273":{"id":"fr-mm-addedb33f8465fd6a2da1376cf99bee6","oldLevel":"A2","newLevel":"A1"},"fr-flelex-8318":{"id":"fr-mm-36ec49eb67815175a06fe1e9b4e9d47d","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8496":{"id":"fr-mm-8f29aa37304e5dcf90118dd4142c124f","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8599":{"id":"fr-mm-07029e04f3f15d41aa9b7c5b0a767037","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8630":{"id":"fr-mm-49583930516c5887b13ceeeb2d874ce8","oldLevel":"A2","newLevel":"A1"},"fr-flelex-8661":{"id":"fr-mm-0eb307ffba955be29ca9c0e1138b4c81","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8755":{"id":"fr-mm-2efa80491caf5c46acdddfc1d39d257c","oldLevel":"A2","newLevel":"A1"},"fr-flelex-8788":{"id":"fr-mm-3aec3b2327045e32ac729a7b7d1b1246","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8858":{"id":"fr-mm-cce10722cf6d5b9fbf05874b878f5a02","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8879":{"id":"fr-mm-5b89f4ed662e5f93be1e7a75d0dbe495","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8908":{"id":"fr-mm-6bc1b6c07a71523fb8d3038947d8d06f","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9054":{"id":"fr-mm-253078f80c375b269820527372ff1349","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9134":{"id":"fr-mm-d088f1a969a15e89bc36cd67187b080a","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9145":{"id":"fr-mm-a54537add0e35453a3ece63690e33bc2","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9159":{"id":"fr-mm-ecc1d2c93e165334a0debeb614ed1053","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9194":{"id":"fr-mm-9c698ebb7e8e52f39d7cbfd31a14b768","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9354":{"id":"fr-mm-b1a4188de409540894dfb7107c9a6ab8","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9373":{"id":"fr-mm-0f0e0ef6f8c75534bbea2c7baf76a00a","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9379":{"id":"fr-mm-d8ae3e3f73cb5fadbd98599af7d959a8","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9384":{"id":"fr-mm-e7568415785e56168c8ec4c75209e9d4","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9469":{"id":"fr-independent-b1-0243","oldLevel":"A2","newLevel":"B1"},"fr-flelex-9504":{"id":"fr-mm-961a4959788f594ca054950f99152578","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9522":{"id":"fr-mm-62eb8f099a1b593988547752a23a7ef3","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9545":{"id":"fr-mm-ce71badfd7855adea550d99feed8a39d","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9552":{"id":"fr-mm-1e2ee5bb498052d1a26d0777748918fe","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9667":{"id":"fr-mm-72d47fa046ec5cbdbf1c680f1384dcc2","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9684":{"id":"fr-mm-4cb5976fad7456998cd9a97eba15e876","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9697":{"id":"fr-mm-fb206bb10b315cc783872593f62082a3","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9728":{"id":"fr-mm-cf47adcaa36651f08cc85a98ddff1931","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9860":{"id":"fr-mm-f628a2ed9e4b5887a35ab7b65a022b78","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9904":{"id":"fr-independent-b1-0659","oldLevel":"A2","newLevel":"B1"},"fr-flelex-9945":{"id":"fr-mm-2a4b7b2152cc5f41a4feb46da8f07ecc","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9953":{"id":"fr-mm-62afa71446e75742aaede0716dfbafd9","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9969":{"id":"fr-mm-9aa8c564a4aa53f7952df10acda8aac7","oldLevel":"A2","newLevel":"A1"},"fr-flelex-9972":{"id":"fr-mm-a5b151dcf0b35e3d91fcc4ca178e4895","oldLevel":"A2","newLevel":"A2"},"fr-flelex-9981":{"id":"fr-independent-v02-b1-0332","oldLevel":"A2","newLevel":"B1"},"fr-flelex-9991":{"id":"fr-mm-c119604d04555dfaa3a14d4da4d324db","oldLevel":"A2","newLevel":"A1"},"fr-flelex-10093":{"id":"fr-independent-v02-b1-0177","oldLevel":"A2","newLevel":"B1"},"fr-flelex-10103":{"id":"fr-independent-v02-b1-0148","oldLevel":"A2","newLevel":"B1"},"fr-flelex-10130":{"id":"fr-independent-b1-0681","oldLevel":"A2","newLevel":"B1"},"fr-flelex-10270":{"id":"fr-independent-b1-0249","oldLevel":"A2","newLevel":"B1"},"fr-flelex-10341":{"id":"fr-independent-b1-0391","oldLevel":"A2","newLevel":"B1"},"fr-flelex-10404":{"id":"fr-independent-b1-0123","oldLevel":"A2","newLevel":"B1"},"fr-flelex-10567":{"id":"fr-mm-1dda9c3c806752db8fdb1710f4d5f775","oldLevel":"A2","newLevel":"A2"},"fr-flelex-10624":{"id":"fr-mm-d93cceb076d952fc91588356f8c2f967","oldLevel":"A2","newLevel":"A1"},"fr-flelex-10649":{"id":"fr-mm-45a29f5eeefa593cb2c6d4cd0604be4c","oldLevel":"A2","newLevel":"A2"},"fr-flelex-10671":{"id":"fr-mm-43f6497d2af653e68b0adc89b066f1fd","oldLevel":"A2","newLevel":"A1"},"fr-flelex-10690":{"id":"fr-mm-23d6bd172812566a9c020a7ffbfe1822","oldLevel":"A2","newLevel":"A2"},"fr-flelex-10714":{"id":"fr-independent-b1-0252","oldLevel":"A2","newLevel":"B1"},"fr-flelex-10726":{"id":"fr-independent-b1-0085","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11244":{"id":"fr-mm-596b8e9cc36559198cb4f986885c5477","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11405":{"id":"fr-independent-v02-b1-0270","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11526":{"id":"fr-mm-069ff8bf6eca5695ada8b127fe875157","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11615":{"id":"fr-mm-f373ff9372725713a533f541b1c11be2","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11655":{"id":"fr-mm-b40c0609c30c56018081a3fa4dfd9054","oldLevel":"A2","newLevel":"A1"},"fr-flelex-11687":{"id":"fr-mm-06f1ddfc56e35894acec17891ab8722f","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11713":{"id":"fr-mm-1759d781753e529399d8fa9336d8a35c","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11732":{"id":"fr-mm-b9c9f62920915af19a09ab0b46c7174f","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11804":{"id":"fr-mm-6e581f97aba85c62a58cff4d8bb0fe6b","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11805":{"id":"fr-independent-b1-0127","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11826":{"id":"fr-independent-b1-0583","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11858":{"id":"fr-independent-b1-0263","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11868":{"id":"fr-mm-3ab0e3a06dcf581db0318d09954a564c","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11967":{"id":"fr-mm-d7a4bdc875fe5c01ae8c48571665b6af","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11976":{"id":"fr-independent-b1-0265","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11992":{"id":"fr-mm-3855570095c9591d8699cae7f077d2ca","oldLevel":"A2","newLevel":"A2"},"fr-flelex-12055":{"id":"fr-independent-b1-0366","oldLevel":"A2","newLevel":"B1"},"fr-flelex-12073":{"id":"fr-mm-152a917c47c858ce808e458a057fecce","oldLevel":"A2","newLevel":"A2"},"fr-flelex-12258":{"id":"fr-mm-f54066ba7f045bd9b80b40a424296212","oldLevel":"A2","newLevel":"A2"},"fr-flelex-12327":{"id":"fr-independent-b1-0152","oldLevel":"A2","newLevel":"B1"},"fr-flelex-12391":{"id":"fr-mm-a8fd795ba3cc5c22a6801b18cf994ee1","oldLevel":"A2","newLevel":"A2"},"fr-flelex-12409":{"id":"fr-independent-b1-0685","oldLevel":"A2","newLevel":"B1"},"fr-flelex-12578":{"id":"fr-mm-ca406ea05c4654598604eda2068e08e7","oldLevel":"A2","newLevel":"A2"},"fr-flelex-12622":{"id":"fr-independent-v02-b1-0488","oldLevel":"A2","newLevel":"B1"},"fr-flelex-12789":{"id":"fr-independent-v02-b1-0217","oldLevel":"A2","newLevel":"B1"},"fr-flelex-12865":{"id":"fr-mm-9d4b8bc4d761583dad013d108ba5cf3d","oldLevel":"A2","newLevel":"A2"},"fr-flelex-13334":{"id":"fr-mm-ace9cc1bdb995a6e8807921113d04d0e","oldLevel":"A2","newLevel":"A1"},"fr-flelex-13428":{"id":"fr-mm-8673d9cfb4245d42b04ff65dd5077871","oldLevel":"A2","newLevel":"A1"},"fr-flelex-13479":{"id":"fr-independent-b1-0130","oldLevel":"A2","newLevel":"B1"},"fr-flelex-13496":{"id":"fr-mm-0fc145d73ba452618fb1cd1795b4e617","oldLevel":"A2","newLevel":"A1"},"fr-flelex-13502":{"id":"fr-independent-v02-b1-0411","oldLevel":"A2","newLevel":"B1"},"fr-flelex-13732":{"id":"fr-mm-b9617db1327f5fbbb94a4f6712aee884","oldLevel":"A2","newLevel":"A2"},"fr-flelex-13756":{"id":"fr-mm-3c868ff87bc15ed8a1a4de48b0d287fa","oldLevel":"A2","newLevel":"A1"},"fr-flelex-13765":{"id":"fr-mm-c01f104a55335243827ff16ece5830dd","oldLevel":"A2","newLevel":"A1"},"fr-flelex-14011":{"id":"fr-independent-b1-0316","oldLevel":"A2","newLevel":"B1"},"fr-flelex-14100":{"id":"fr-mm-c407d6b4eba45aab8637d90aa64e155a","oldLevel":"A2","newLevel":"A2"},"fr-flelex-14182":{"id":"fr-mm-823601d6a89d5a468fe7ab5529e4efe3","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2384":{"id":"fr-mm-806050d23c5c50299adb9c62eac8a1fd","oldLevel":"A2","newLevel":"A1"},"fr-flelex-2609":{"id":"fr-mm-c333474297545cfbaa1486961b6e6d66","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2613":{"id":"fr-mm-0bdb4a9ace525c23a352e1c5270cf6c1","oldLevel":"A2","newLevel":"A2"},"fr-flelex-2691":{"id":"fr-independent-b1-0340","oldLevel":"A2","newLevel":"B1"},"fr-flelex-2974":{"id":"fr-independent-b1-0278","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3356":{"id":"fr-independent-b1-0342","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3366":{"id":"fr-independent-b1-0629","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3378":{"id":"fr-mm-bc421ff62f555b24b1c2b91e67eed21d","oldLevel":"A2","newLevel":"A1"},"fr-flelex-3518":{"id":"fr-mm-3382440206f957489769a7fdfb32b33d","oldLevel":"A2","newLevel":"A1"},"fr-flelex-3529":{"id":"fr-mm-34e6c6caeb8c507a94448d1fea1f42ab","oldLevel":"A2","newLevel":"A2"},"fr-flelex-3703":{"id":"fr-independent-b1-0653","oldLevel":"A2","newLevel":"B1"},"fr-flelex-3928":{"id":"fr-mm-db75088c08655b6281550203895fc0f5","oldLevel":"A2","newLevel":"A1"},"fr-flelex-3935":{"id":"fr-independent-b1-0672","oldLevel":"A2","newLevel":"B1"},"fr-flelex-4007":{"id":"fr-mm-85aaa6e1cb035deb879ed0d2439d9c15","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4077":{"id":"fr-mm-4a0a9de3edae5942b455e035672abb3a","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4081":{"id":"fr-mm-cc41deb485b5501bbcdfbd0fe228805e","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4693":{"id":"fr-mm-965fe338b2bc56249bc019730b5c1bd4","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4784":{"id":"fr-mm-afccb58e5260506da7dcd5bebf8586af","oldLevel":"A2","newLevel":"A2"},"fr-flelex-4988":{"id":"fr-independent-v02-b1-0007","oldLevel":"A2","newLevel":"B1"},"fr-flelex-5137":{"id":"fr-mm-d8a252adc488566ba61c4be5e49fb1c9","oldLevel":"A2","newLevel":"A1"},"fr-flelex-5187":{"id":"fr-mm-d043a40448365345a6029c0ebbbbfe60","oldLevel":"A2","newLevel":"A2"},"fr-flelex-5470":{"id":"fr-independent-v02-b1-0255","oldLevel":"A2","newLevel":"B1"},"fr-flelex-5676":{"id":"fr-mm-fcf725f88fae505e98521065feaccf63","oldLevel":"A2","newLevel":"A2"},"fr-flelex-5985":{"id":"fr-mm-1ff8ecfaa07c5d1ca2575fe8f199716d","oldLevel":"A2","newLevel":"A2"},"fr-flelex-6298":{"id":"fr-mm-93f0e262da295a1f9a557ab76b47a2b4","oldLevel":"A2","newLevel":"A2"},"fr-flelex-6335":{"id":"fr-independent-v02-b1-0257","oldLevel":"A2","newLevel":"B1"},"fr-flelex-6687":{"id":"fr-independent-adv-v01-b2-0243","oldLevel":"A2","newLevel":"B2"},"fr-flelex-6755":{"id":"fr-independent-adv-v01-b2-0397","oldLevel":"A2","newLevel":"B2"},"fr-flelex-6827":{"id":"fr-mm-a20a46af70fa597fa510aeebcc05df25","oldLevel":"A2","newLevel":"A2"},"fr-flelex-6845":{"id":"fr-independent-b1-0641","oldLevel":"A2","newLevel":"B1"},"fr-flelex-6915":{"id":"fr-independent-b1-0231","oldLevel":"A2","newLevel":"B1"},"fr-flelex-7038":{"id":"fr-independent-b1-0165","oldLevel":"A2","newLevel":"B1"},"fr-flelex-7137":{"id":"fr-independent-b1-0234","oldLevel":"A2","newLevel":"B1"},"fr-flelex-7197":{"id":"fr-mm-350a05d37f7452edbaad85f396a36200","oldLevel":"A2","newLevel":"A2"},"fr-flelex-7393":{"id":"fr-mm-c027c992d23854249b9f3c4628690d7d","oldLevel":"A2","newLevel":"A2"},"fr-flelex-7523":{"id":"fr-mm-850927488f8457d7a6cc776591527766","oldLevel":"A2","newLevel":"A2"},"fr-flelex-7897":{"id":"fr-mm-9da52b5ab22f551e8444e0c7bb670ca3","oldLevel":"A2","newLevel":"A1"},"fr-flelex-7912":{"id":"fr-mm-250479c5e3425d4aa1b261e434f2eae5","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8004":{"id":"fr-mm-1245bdaa3d255070b099f1b6157680ec","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8037":{"id":"fr-mm-32145ad6f74d5ab88c3f62157f101088","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8060":{"id":"fr-mm-bc26ed0798ed5234855026bc9ee5a126","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8267":{"id":"fr-mm-a94fa67a49555a1f8173a7292805d988","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8353":{"id":"fr-mm-6349b24046fd5a3e87b9d90422c97ebb","oldLevel":"A2","newLevel":"A1"},"fr-flelex-8527":{"id":"fr-mm-f719dde675675667a2ec5a39677bef6c","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8563":{"id":"fr-mm-f4585dcaee00587ca6b531b5e721e788","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8624":{"id":"fr-mm-6d64653b02d15708abacd7e053841f02","oldLevel":"A2","newLevel":"A2"},"fr-flelex-8647":{"id":"fr-mm-1d910057f19657b4a04d66a8e40e3728","oldLevel":"A2","newLevel":"A1"},"fr-flelex-8722":{"id":"fr-independent-b1-0480","oldLevel":"A2","newLevel":"B1"},"fr-flelex-8825":{"id":"fr-independent-b1-0426","oldLevel":"A2","newLevel":"B1"},"fr-flelex-9318":{"id":"fr-mm-ae491cf71a435a93ad8c0dafba18f37e","oldLevel":"A2","newLevel":"A2"},"fr-flelex-10007":{"id":"fr-independent-b1-0121","oldLevel":"A2","newLevel":"B1"},"fr-flelex-10254":{"id":"fr-mm-568a02f9533f5c659bbe4083da2f0721","oldLevel":"A2","newLevel":"A2"},"fr-flelex-10898":{"id":"fr-mm-2d09d4292a465669984cd42b7c9b01da","oldLevel":"A2","newLevel":"A2"},"fr-flelex-11065":{"id":"fr-independent-b1-0545","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11084":{"id":"fr-independent-v02-b1-0278","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11114":{"id":"fr-independent-b1-0362","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11166":{"id":"fr-independent-b1-0363","oldLevel":"A2","newLevel":"B1"},"fr-flelex-11208":{"id":"fr-mm-2ec972efde1d50c595d2eef9c7e18034","oldLevel":"A2","newLevel":"A1"},"fr-flelex-12990":{"id":"fr-independent-b1-0271","oldLevel":"A2","newLevel":"B1"},"fr-flelex-13805":{"id":"fr-mm-36d3946b2fdf544d9d25982b78d9f5dc","oldLevel":"A2","newLevel":"A2"},"fr-flelex-13812":{"id":"fr-mm-65cd01f6892f55d4ab0c17302b55d7be","oldLevel":"A2","newLevel":"A1"},"fr-flelex-13848":{"id":"fr-independent-b1-0421","oldLevel":"A2","newLevel":"B1"},"fr-flelex-13849":{"id":"fr-independent-b1-0273","oldLevel":"A2","newLevel":"B1"},"fr-flelex-13958":{"id":"fr-independent-b1-0434","oldLevel":"A2","newLevel":"B1"},"fr-flelex-14040":{"id":"fr-mm-ece96636f4a25a1dabe2b6de73d024e9","oldLevel":"A2","newLevel":"A2"},"fr-flelex-14047":{"id":"fr-mm-06c4ad47b5965b69a6fd4d7bfcd1166c","oldLevel":"A2","newLevel":"A2"},"fr-flelex-14068":{"id":"fr-mm-2fcdc4467a5159c7925a6dbf26f9e590","oldLevel":"A2","newLevel":"A2"},"fr-flelex-14227":{"id":"fr-independent-b1-0705","oldLevel":"A2","newLevel":"B1"},"fr-flelex-14228":{"id":"fr-independent-v02-b1-0014","oldLevel":"A2","newLevel":"B1"},"fr-flelex-27":{"id":"fr-independent-v02-b1-0001","oldLevel":"B1","newLevel":"B1"},"fr-flelex-45":{"id":"fr-independent-b1-0177","oldLevel":"B1","newLevel":"B1"},"fr-flelex-55":{"id":"fr-independent-b1-0179","oldLevel":"B1","newLevel":"B1"},"fr-flelex-106":{"id":"fr-mm-586f7dac2d925c6888437ffb74d1009e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-119":{"id":"fr-independent-v02-b1-0199","oldLevel":"B1","newLevel":"B1"},"fr-flelex-121":{"id":"fr-independent-v02-b1-0312","oldLevel":"B1","newLevel":"B1"},"fr-flelex-125":{"id":"fr-mm-c5e45a1d593e5a9ea0a0fa9feb1e517c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-146":{"id":"fr-independent-v02-b1-0111","oldLevel":"B1","newLevel":"B1"},"fr-flelex-168":{"id":"fr-independent-v02-b1-0324","oldLevel":"B1","newLevel":"B1"},"fr-flelex-187":{"id":"fr-independent-b1-0620","oldLevel":"B1","newLevel":"B1"},"fr-flelex-190":{"id":"fr-mm-2d7ca581da015fe09cab027bb9f4b1ed","oldLevel":"B1","newLevel":"A2"},"fr-flelex-246":{"id":"fr-independent-v02-b1-0288","oldLevel":"B1","newLevel":"B1"},"fr-flelex-254":{"id":"fr-independent-v02-b1-0005","oldLevel":"B1","newLevel":"B1"},"fr-flelex-271":{"id":"fr-independent-v02-b1-0398","oldLevel":"B1","newLevel":"B1"},"fr-flelex-307":{"id":"fr-independent-adv-v01-b2-0244","oldLevel":"B1","newLevel":"B2"},"fr-flelex-457":{"id":"fr-mm-ea81b9f4c3625c3e8e1ca453e60a0fdf","oldLevel":"B1","newLevel":"A2"},"fr-flelex-515":{"id":"fr-independent-v02-b1-0157","oldLevel":"B1","newLevel":"B1"},"fr-flelex-516":{"id":"fr-independent-b1-0506","oldLevel":"B1","newLevel":"B1"},"fr-flelex-584":{"id":"fr-mm-9d46bd58907d579f8036a8490a6c17ca","oldLevel":"B1","newLevel":"A2"},"fr-flelex-621":{"id":"fr-independent-v02-b1-0017","oldLevel":"B1","newLevel":"B1"},"fr-flelex-695":{"id":"fr-independent-v02-b1-0456","oldLevel":"B1","newLevel":"B1"},"fr-flelex-786":{"id":"fr-mm-f9f9bee9c3dd531cbd172d44b6640256","oldLevel":"B1","newLevel":"A1"},"fr-flelex-799":{"id":"fr-mm-5011b7a370465420ac86b66a0a8b1529","oldLevel":"B1","newLevel":"A2"},"fr-flelex-818":{"id":"fr-independent-v02-b1-0347","oldLevel":"B1","newLevel":"B1"},"fr-flelex-834":{"id":"fr-independent-b1-0277","oldLevel":"B1","newLevel":"B1"},"fr-flelex-860":{"id":"fr-mm-f092e6bdb9ea54aa9ffa5523bcd2bac4","oldLevel":"B1","newLevel":"A2"},"fr-flelex-887":{"id":"fr-mm-d041b5c69d005e47b62d561f7b4120bb","oldLevel":"B1","newLevel":"A1"},"fr-flelex-945":{"id":"fr-independent-v02-b1-0377","oldLevel":"B1","newLevel":"B1"},"fr-flelex-965":{"id":"fr-independent-b1-0508","oldLevel":"B1","newLevel":"B1"},"fr-flelex-989":{"id":"fr-independent-b1-0064","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8535":{"id":"fr-independent-b1-0656","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8621":{"id":"fr-mm-126e53e3dfef5139abcfe206568e42d8","oldLevel":"B1","newLevel":"A1"},"fr-flelex-8709":{"id":"fr-mm-c7f7ad384ca657d394059fc8c4dd25bf","oldLevel":"B1","newLevel":"A2"},"fr-flelex-8737":{"id":"fr-independent-v02-b1-0346","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8771":{"id":"fr-independent-b1-0239","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8803":{"id":"fr-independent-b1-0538","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8817":{"id":"fr-mm-46aadab08441577dba67a6e49d3e4389","oldLevel":"B1","newLevel":"A2"},"fr-flelex-8818":{"id":"fr-independent-v02-b1-0465","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8822":{"id":"fr-independent-v02-b1-0232","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8901":{"id":"fr-independent-b1-0703","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8943":{"id":"fr-independent-b1-0704","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8969":{"id":"fr-mm-9c05cc4d25f955dc960e88e58cbd815f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-8989":{"id":"fr-mm-b78483b8ff5c5a96813dde509dc53493","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9033":{"id":"fr-mm-0912b1d0e8d259b3bc2556f1d5ce4e97","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9037":{"id":"fr-independent-b1-0080","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9059":{"id":"fr-mm-f68c1f9b6c9654589914e9078c9b0ea0","oldLevel":"B1","newLevel":"A1"},"fr-flelex-9068":{"id":"fr-mm-1615c9795d8253edbee4e7286289b37d","oldLevel":"B1","newLevel":"A1"},"fr-flelex-9141":{"id":"fr-mm-5b43c8f390735b51a84afbb95fa334eb","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9142":{"id":"fr-independent-v02-b1-0437","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9144":{"id":"fr-mm-a5f0011d3c0159c6bb9371570552c094","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9200":{"id":"fr-mm-e4765cab4dd8519a9ae931edb8cc8f57","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9206":{"id":"fr-independent-v02-b1-0143","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9212":{"id":"fr-mm-dbbf29d7c5ee50e9991fe5fa9a24e3dc","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9311":{"id":"fr-mm-230a67e3f7045ae99c294223f67f5515","oldLevel":"B1","newLevel":"A1"},"fr-flelex-1031":{"id":"fr-independent-b1-0509","oldLevel":"B1","newLevel":"B1"},"fr-flelex-1038":{"id":"fr-independent-b1-0443","oldLevel":"B1","newLevel":"B1"},"fr-flelex-1085":{"id":"fr-mm-e4d466e81170592a90f6c90332d53ee2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1088":{"id":"fr-independent-v02-b1-0243","oldLevel":"B1","newLevel":"B1"},"fr-flelex-1095":{"id":"fr-independent-b1-0445","oldLevel":"B1","newLevel":"B1"},"fr-flelex-1105":{"id":"fr-mm-368d014126c65a5d8679b87d53bd44e3","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1136":{"id":"fr-mm-f64680c35a4f5c09bfc8327ce92cd1bd","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1195":{"id":"fr-mm-440e974ca5e55a2c8f1ff96244c56347","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1238":{"id":"fr-independent-v02-b1-0520","oldLevel":"B1","newLevel":"B1"},"fr-flelex-1272":{"id":"fr-mm-4ac5da9318e853fa9ddd5fc1997ccef2","oldLevel":"B1","newLevel":"A1"},"fr-flelex-1311":{"id":"fr-mm-7a755b3a09845c30ad44a937c559e656","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1322":{"id":"fr-mm-6471940464c05978bb291084d9dc1981","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1411":{"id":"fr-independent-b1-0550","oldLevel":"B1","newLevel":"B1"},"fr-flelex-1519":{"id":"fr-mm-79d281716b9958db8b8046ab52251112","oldLevel":"B1","newLevel":"A1"},"fr-flelex-1531":{"id":"fr-mm-ffd4de28cc71530485dc734bb616623f","oldLevel":"B1","newLevel":"A1"},"fr-flelex-1560":{"id":"fr-mm-c04e8ea0bff25b899b2408e966445d84","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1592":{"id":"fr-mm-08e1113149c15dc3a9fd4792519194ad","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1640":{"id":"fr-mm-6e40f9c450095b9896a15f0d0590bf5a","oldLevel":"B1","newLevel":"A1"},"fr-flelex-1653":{"id":"fr-mm-e6f73da79bc35e2bb3b5d0850c14b80c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1654":{"id":"fr-mm-e5e223074ce854489a6bb438361fdbfd","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1717":{"id":"fr-mm-833b4fd4afc65179a7ae0afa20947e3c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1735":{"id":"fr-independent-v02-b1-0107","oldLevel":"B1","newLevel":"B1"},"fr-flelex-1743":{"id":"fr-mm-8aeab56d5a335f9e9b0b0eb0376694a9","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1751":{"id":"fr-mm-977558cd9abe5f57b81fd18aac7ad1c0","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1771":{"id":"fr-mm-810b0d21d1d256b9a6ee0cfe15d283c1","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9341":{"id":"fr-mm-a2978c6abb675a7ab1d573420af29d5c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9344":{"id":"fr-mm-7a313eaaf16b5c0abfc5a39487e8c7d3","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9357":{"id":"fr-mm-d3c76f80fb7754a7957ecf6c260b5d50","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9361":{"id":"fr-mm-dc8cf7e5d63e5362a641617634b14fd7","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9366":{"id":"fr-independent-b1-0358","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9372":{"id":"fr-mm-768ac13df9f85b4dbedad63de20089cd","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9444":{"id":"fr-mm-efb29231903454728591cee2c27aacdf","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9445":{"id":"fr-mm-069dfb78535155179db3b7e730475db0","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9465":{"id":"fr-independent-b1-0025","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9491":{"id":"fr-mm-d8fd0adf876e5170b9f4873fdb6a1755","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9547":{"id":"fr-independent-v02-b1-0327","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9548":{"id":"fr-mm-85cc258dcf855a3091267cd3224a8c82","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9564":{"id":"fr-independent-v02-b1-0056","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9617":{"id":"fr-mm-04d2dd87f63053febf6f0273bb977b8a","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9640":{"id":"fr-mm-8e8bc442e8b75c86881adabac11034be","oldLevel":"B1","newLevel":"A1"},"fr-flelex-9650":{"id":"fr-mm-8f9a26a049e15fc387d61090a2353e36","oldLevel":"B1","newLevel":"A1"},"fr-flelex-9655":{"id":"fr-mm-75faf26e6cee588f8f3cf1c9faadb55a","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9664":{"id":"fr-independent-b1-0359","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9686":{"id":"fr-mm-7c86496e937d5906ad7aa8e412f19ede","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9716":{"id":"fr-mm-c3f53d7880645a5297b84ab05b043cd8","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9750":{"id":"fr-mm-453cf0d8368251fe8f67f897fd6f5b0e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9756":{"id":"fr-mm-059aac9be09f549588b3a3eabbf83811","oldLevel":"B1","newLevel":"A1"},"fr-flelex-9762":{"id":"fr-mm-c2c4f681b3e7570cbc3b084c18080d9f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9783":{"id":"fr-mm-b36d7b9ded8d5a2fab07acfb6446c64e","oldLevel":"B1","newLevel":"A1"},"fr-flelex-9790":{"id":"fr-mm-a70ca58532a65738a85e67cd80df5941","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9804":{"id":"fr-independent-adv-v01-b2-0741","oldLevel":"B1","newLevel":"B2"},"fr-flelex-9817":{"id":"fr-mm-87fe497261ef5d3ba7fbe9c5ab11c7d6","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9887":{"id":"fr-independent-v02-b1-0328","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9896":{"id":"fr-independent-b1-0245","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9938":{"id":"fr-mm-14957ca363b256a984d1aaa9f9752675","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9947":{"id":"fr-mm-5e9214cac88e5a279b8cdc9710457159","oldLevel":"B1","newLevel":"A2"},"fr-flelex-9962":{"id":"fr-independent-v02-b1-0136","oldLevel":"B1","newLevel":"B1"},"fr-flelex-9978":{"id":"fr-independent-v02-b1-0333","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10020":{"id":"fr-independent-b1-0660","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10057":{"id":"fr-mm-af9fdad037e85c8cb8be88646e6bde5a","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10063":{"id":"fr-mm-7e0faca1fa45506e92f56ed2fcb64b4a","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10106":{"id":"fr-independent-b1-0247","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10116":{"id":"fr-independent-b1-0248","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10125":{"id":"fr-independent-v02-b1-0284","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10126":{"id":"fr-mm-cd7d188f42e35d2994a3ed2d682eccb9","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10129":{"id":"fr-independent-b1-0491","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10176":{"id":"fr-independent-adv-v01-b2-0298","oldLevel":"B1","newLevel":"B2"},"fr-flelex-10188":{"id":"fr-independent-v02-b1-0259","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10242":{"id":"fr-independent-b1-0710","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10247":{"id":"fr-independent-v02-b1-0499","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10271":{"id":"fr-mm-6e3faaeceb7a55f38686f2a6a23c13d1","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10273":{"id":"fr-independent-v02-b1-0101","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10333":{"id":"fr-independent-b1-0541","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10358":{"id":"fr-mm-3474eaccad54503a910cc6a3feefb02a","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10368":{"id":"fr-mm-d0ace55a08a459e3b442147aa3e9a026","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10399":{"id":"fr-mm-dff354a8eeac5494a429539815c09b82","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10400":{"id":"fr-mm-1bd3e6bef4595e69b43c889ec4071b6d","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10401":{"id":"fr-independent-b1-0122","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10416":{"id":"fr-independent-v02-b1-0074","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10533":{"id":"fr-independent-adv-v01-b2-0546","oldLevel":"B1","newLevel":"B2"},"fr-flelex-10657":{"id":"fr-independent-b1-0251","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10708":{"id":"fr-independent-b1-0577","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10709":{"id":"fr-mm-b29020e52bc558eb8f31e020425ce789","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10715":{"id":"fr-mm-906d2da89ee85383a6c2cb84eac3eec2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10780":{"id":"fr-mm-e66b87613d90527491f5f6990bb6dd7a","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10792":{"id":"fr-independent-b1-0086","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10801":{"id":"fr-independent-b1-0030","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10878":{"id":"fr-independent-v02-b1-0446","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10955":{"id":"fr-mm-2cd3abda25b1500e8040014aacb828ee","oldLevel":"B1","newLevel":"A2"},"fr-flelex-10984":{"id":"fr-independent-b1-0087","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10988":{"id":"fr-independent-b1-0612","oldLevel":"B1","newLevel":"B1"},"fr-flelex-10990":{"id":"fr-mm-f9259e54f61051f6bf48e8555593689f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11024":{"id":"fr-independent-b1-0146","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11027":{"id":"fr-mm-3b0197fbeaf25f328de4c6fbf9de8ac2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11033":{"id":"fr-independent-adv-v01-b2-0912","oldLevel":"B1","newLevel":"B2"},"fr-flelex-11060":{"id":"fr-mm-1cedea9cd49d529e870e910420b74b1e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11062":{"id":"fr-mm-4810925fe8ab5353bd7cfe24fb67003c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11072":{"id":"fr-independent-b1-0088","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11076":{"id":"fr-independent-b1-0290","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11129":{"id":"fr-independent-v02-b1-0192","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11133":{"id":"fr-independent-b1-0580","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11157":{"id":"fr-mm-24d3d586c0745e56ac90cf62ba7dc0fc","oldLevel":"B1","newLevel":"A1"},"fr-flelex-11169":{"id":"fr-mm-c12caac8260553af807a75a464a7b885","oldLevel":"B1","newLevel":"A1"},"fr-flelex-11191":{"id":"fr-independent-b1-0682","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11211":{"id":"fr-independent-adv-v01-b2-0362","oldLevel":"B1","newLevel":"B2"},"fr-flelex-11220":{"id":"fr-mm-b56951e15906575aac3db292e93beb5a","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11259":{"id":"fr-mm-916510766ad7504b9b0aa7010b53916e","oldLevel":"B1","newLevel":"A1"},"fr-flelex-11317":{"id":"fr-mm-516646c92d8c591c96239fa26778ffcd","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11330":{"id":"fr-independent-v02-b1-0433","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11338":{"id":"fr-mm-9855502a7317533893493a19dc31c9b2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11345":{"id":"fr-independent-b1-0033","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11383":{"id":"fr-independent-b1-0148","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11387":{"id":"fr-independent-v02-b1-0191","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11409":{"id":"fr-independent-b1-0615","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11412":{"id":"fr-independent-b1-0257","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11418":{"id":"fr-independent-v02-b1-0038","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11436":{"id":"fr-mm-37781bb07eb3545ab8d2c192a668979b","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11456":{"id":"fr-independent-b1-0258","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11457":{"id":"fr-independent-b1-0494","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11487":{"id":"fr-mm-c3d5da0c73065dabb9a30bfedd688019","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11488":{"id":"fr-mm-64bdf565a5f259c0b48b26c86a622fd5","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11520":{"id":"fr-mm-04befc7c8ee05be49ba5b53bc31d6ca2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11546":{"id":"fr-mm-157fefaefb4a52218ae1048a21954e6f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11573":{"id":"fr-independent-b1-0036","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11652":{"id":"fr-mm-6f80c35d8530511a8b14232744e52469","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11659":{"id":"fr-mm-2bfb22b0281f5ddea30f775c702cf036","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11686":{"id":"fr-mm-b991eac84ab757319df901aecda7faf9","oldLevel":"B1","newLevel":"A1"},"fr-flelex-11720":{"id":"fr-independent-b1-0039","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11727":{"id":"fr-mm-1dbee723d9e75266b6342c845794f40c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11811":{"id":"fr-mm-289249ff665b5d70ad9e8c12b9c95d09","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11818":{"id":"fr-mm-baaeeb9c546f5b2eb383c32727a55ca1","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11833":{"id":"fr-mm-9f6db0e5c7615425b592bb91b287af2a","oldLevel":"B1","newLevel":"A1"},"fr-flelex-11840":{"id":"fr-mm-c01d6e2068705b20ba357a00ab169a7c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11867":{"id":"fr-mm-c31ab732d1945881807ab43837adfe15","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11889":{"id":"fr-mm-b249007a24c05279a815cff9b24bb163","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11896":{"id":"fr-mm-424abc70c98d5a7d946cfbb98d3799ab","oldLevel":"B1","newLevel":"A1"},"fr-flelex-11921":{"id":"fr-mm-3ae05662d8145a7faab2582a82459a94","oldLevel":"B1","newLevel":"A1"},"fr-flelex-11941":{"id":"fr-independent-b1-0173","oldLevel":"B1","newLevel":"B1"},"fr-flelex-11947":{"id":"fr-mm-38bf9f38b686558a9276bbc2aa280a33","oldLevel":"B1","newLevel":"A2"},"fr-flelex-11950":{"id":"fr-independent-b1-0719","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12034":{"id":"fr-mm-98a8ac02efb25dbb955dbe58c60a9af2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12037":{"id":"fr-mm-21d9ffdd21d25dcca28f6e098ec57f24","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12044":{"id":"fr-mm-18e110dcbfb8552ca44cbd315a28af3e","oldLevel":"B1","newLevel":"A1"},"fr-flelex-12141":{"id":"fr-independent-v02-b1-0386","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12152":{"id":"fr-independent-v02-b1-0482","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12157":{"id":"fr-independent-b1-0128","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12159":{"id":"fr-mm-d63546501ab55525ace45b67da57e83c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12257":{"id":"fr-mm-22b66f3f65e15d6ab76546f5a6577c08","oldLevel":"B1","newLevel":"A1"},"fr-flelex-12308":{"id":"fr-mm-2d38b6d217d8568987bd9f5dd50241c6","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12311":{"id":"fr-independent-v02-b1-0485","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12364":{"id":"fr-independent-adv-v01-b2-0062","oldLevel":"B1","newLevel":"B2"},"fr-flelex-12394":{"id":"fr-independent-b1-0267","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12441":{"id":"fr-independent-b1-0099","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12442":{"id":"fr-independent-b1-0722","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12445":{"id":"fr-mm-a16a609970d854c9be7b5841b11fa3ea","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12464":{"id":"fr-mm-08e3ff04bde15d6eae6c56ef02f58106","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12474":{"id":"fr-independent-b1-0100","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12504":{"id":"fr-independent-v02-b1-0349","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12528":{"id":"fr-independent-adv-v01-b2-0507","oldLevel":"B1","newLevel":"B2"},"fr-flelex-12563":{"id":"fr-mm-1f0527b098f85de5a4834aa7a16693d6","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12595":{"id":"fr-mm-b6ab2083b70a568b815cd03a08743301","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12616":{"id":"fr-mm-e18e0ca0705255a287e88598174f2835","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12660":{"id":"fr-mm-e636c80b628e5a80a128d5f78aec2759","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12698":{"id":"fr-mm-201c5f9d9d2b5f0393a1db73aed7843c","oldLevel":"B1","newLevel":"A1"},"fr-flelex-12715":{"id":"fr-mm-8518e5c864ba58b4a63781b174a2ba2f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12717":{"id":"fr-independent-b1-0269","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12725":{"id":"fr-mm-5b3ea179503d5f70a5f40727e9035c3b","oldLevel":"B1","newLevel":"A1"},"fr-flelex-12743":{"id":"fr-mm-8492e96a870058828376f5298992f410","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12747":{"id":"fr-independent-b1-0665","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12797":{"id":"fr-mm-1e6157fe8b0a50a0be7f767a6deda411","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12811":{"id":"fr-independent-b1-0686","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12834":{"id":"fr-mm-f00cb5c10e425a93b31c357791878986","oldLevel":"B1","newLevel":"A1"},"fr-flelex-12862":{"id":"fr-mm-a53762fda188597582b431b8cab97e7b","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12882":{"id":"fr-independent-v02-b1-0231","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12940":{"id":"fr-mm-9fd068a5919850f0b5fb950242ed404f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12953":{"id":"fr-independent-adv-v01-b2-0877","oldLevel":"B1","newLevel":"B2"},"fr-flelex-12965":{"id":"fr-mm-b85e3835abcf5994941ce0edf9ddc105","oldLevel":"B1","newLevel":"A2"},"fr-flelex-12972":{"id":"fr-independent-v02-b1-0068","oldLevel":"B1","newLevel":"B1"},"fr-flelex-12994":{"id":"fr-mm-af3ea27314565983a2aad376d4bb3b2e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13012":{"id":"fr-mm-25644902a5a05da5aa38f7d1795fd494","oldLevel":"B1","newLevel":"A1"},"fr-flelex-13020":{"id":"fr-mm-f55d48694e8b56d08533de6a079ebbdb","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13034":{"id":"fr-independent-adv-v01-b2-0878","oldLevel":"B1","newLevel":"B2"},"fr-flelex-13046":{"id":"fr-independent-v02-b1-0114","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13048":{"id":"fr-independent-v02-b1-0432","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13052":{"id":"fr-mm-a4d0c5756f595762bdf42daa3f7a98ec","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13093":{"id":"fr-mm-9959ba61633d5a32a2ec91f808377bca","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13103":{"id":"fr-independent-v02-b1-0373","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13107":{"id":"fr-independent-b1-0403","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13132":{"id":"fr-mm-55191a53cc5c55b1b28fdf01d672a325","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13163":{"id":"fr-mm-120578bdd19f55848c4203199e48fdb0","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13233":{"id":"fr-independent-b1-0549","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13257":{"id":"fr-independent-b1-0154","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13258":{"id":"fr-independent-v02-b1-0201","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13259":{"id":"fr-independent-v02-b1-0237","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13310":{"id":"fr-independent-adv-v01-b2-0240","oldLevel":"B1","newLevel":"B2"},"fr-flelex-13314":{"id":"fr-mm-2553273ea0dc5170a223e96d9c5ed227","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13356":{"id":"fr-mm-f051f4751cde58ce96bf509822ac113b","oldLevel":"B1","newLevel":"A1"},"fr-flelex-13362":{"id":"fr-mm-1555f3138e045f1ab5bd75745d6c96a7","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13363":{"id":"fr-independent-v02-b1-0462","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13372":{"id":"fr-mm-82742816ec94521694c67f14677fe758","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13383":{"id":"fr-mm-0cc14dd15d035ef6917c8a1da6344a3b","oldLevel":"B1","newLevel":"A1"},"fr-flelex-13416":{"id":"fr-mm-b004aa2463ce5aaa94f4720191c4dff3","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13443":{"id":"fr-mm-fe837a797a1f5a4899eaac0589b0a597","oldLevel":"B1","newLevel":"A1"},"fr-flelex-13515":{"id":"fr-independent-v02-b1-0238","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13516":{"id":"fr-mm-e80856005d9a5330b01c6086ec2121c3","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13570":{"id":"fr-mm-3b4d5bc8032d5f9b81765946fd5bba06","oldLevel":"B1","newLevel":"A1"},"fr-flelex-13612":{"id":"fr-mm-a0a59eea7f0151bfaf13d728e6d0b460","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13622":{"id":"fr-mm-4a023aee14445029947fd8c4b6e9b484","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13636":{"id":"fr-mm-5afff85499d45ef7943510e2fe41def5","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13660":{"id":"fr-independent-v02-b1-0364","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13681":{"id":"fr-independent-b1-0405","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13682":{"id":"fr-independent-b1-0433","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13814":{"id":"fr-independent-b1-0074","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13843":{"id":"fr-independent-b1-0315","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13851":{"id":"fr-mm-90b8dcf31e1f5db69cecbe6ad8c42213","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13874":{"id":"fr-mm-461aa98991485b5ab17829a69bbfd139","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13891":{"id":"fr-independent-v02-b1-0294","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13901":{"id":"fr-mm-dea0594cd5b35797b68efeac64f927e8","oldLevel":"B1","newLevel":"A2"},"fr-flelex-13933":{"id":"fr-independent-b1-0423","oldLevel":"B1","newLevel":"B1"},"fr-flelex-13993":{"id":"fr-independent-adv-v01-b2-0230","oldLevel":"B1","newLevel":"B2"},"fr-flelex-14038":{"id":"fr-mm-d8741262a6045fba95eac48c5a5edf64","oldLevel":"B1","newLevel":"A1"},"fr-flelex-14050":{"id":"fr-mm-db5c40e5db9c5b31bca9392f20d27ffc","oldLevel":"B1","newLevel":"A1"},"fr-flelex-14160":{"id":"fr-independent-adv-v01-b2-0729","oldLevel":"B1","newLevel":"B2"},"fr-flelex-14170":{"id":"fr-mm-93346cbfd8e455878c219bbd985a2c47","oldLevel":"B1","newLevel":"A2"},"fr-flelex-14198":{"id":"fr-independent-b1-0619","oldLevel":"B1","newLevel":"B1"},"fr-flelex-14219":{"id":"fr-independent-b1-0276","oldLevel":"B1","newLevel":"B1"},"fr-flelex-14223":{"id":"fr-mm-e88eebb9043b5c86801159e71f1da2a9","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1871":{"id":"fr-mm-249d3fa3ba8d5747bc4a9813d277cd2a","oldLevel":"B1","newLevel":"A1"},"fr-flelex-1920":{"id":"fr-independent-b1-0526","oldLevel":"B1","newLevel":"B1"},"fr-flelex-1977":{"id":"fr-mm-ba5d0b9034615454894e489fc31f2c81","oldLevel":"B1","newLevel":"A2"},"fr-flelex-1992":{"id":"fr-mm-743c255b235355278c8331c1e5c1b012","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2019":{"id":"fr-mm-3ba13e679a635004925505005a40297d","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2034":{"id":"fr-mm-6dd69901e5f5510aac03a60b1affaeb2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2064":{"id":"fr-mm-46ae3031e6ff55cd8063754b7e137a1f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2084":{"id":"fr-independent-v02-b1-0060","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2088":{"id":"fr-mm-b1d819d8acf0513d8f1e485cd1d4c856","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2107":{"id":"fr-mm-2614cedae5ad59e0a3c7cb682be4172c","oldLevel":"B1","newLevel":"A1"},"fr-flelex-2150":{"id":"fr-independent-adv-v01-b2-0558","oldLevel":"B1","newLevel":"B2"},"fr-flelex-2156":{"id":"fr-mm-a7e31670011258a18b5d53a320709fb2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2170":{"id":"fr-mm-43f6c90aa24952d9b57c058329d45632","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2180":{"id":"fr-mm-20a185e1b45453bca873b72c4b59dab1","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2193":{"id":"fr-mm-6a9d40db52625638abf966778388ac65","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2257":{"id":"fr-mm-26f614de2e2a5e47a80342f44eeb4777","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2278":{"id":"fr-mm-2a163ab5c2b6556f932d4897f2cce36b","oldLevel":"B1","newLevel":"A1"},"fr-flelex-2437":{"id":"fr-mm-b4c066ba89375380960670f845d9322d","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2447":{"id":"fr-independent-b1-0373","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2454":{"id":"fr-independent-adv-v01-b2-0071","oldLevel":"B1","newLevel":"B2"},"fr-flelex-2476":{"id":"fr-independent-v02-b1-0061","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2491":{"id":"fr-independent-v02-b1-0304","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2493":{"id":"fr-independent-v02-b1-0182","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2549":{"id":"fr-mm-8cf2fe2f17f152308015ac9ee4a832a9","oldLevel":"B1","newLevel":"A1"},"fr-flelex-2602":{"id":"fr-independent-b1-0190","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2657":{"id":"fr-mm-3f36348cb3bb5fd7a42767202a1b3cad","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2713":{"id":"fr-mm-0b336df41fbb5152825a27cb95107054","oldLevel":"B1","newLevel":"A1"},"fr-flelex-2716":{"id":"fr-independent-b1-0645","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2720":{"id":"fr-mm-d328619524fc520aa29f05a8258f85b1","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2722":{"id":"fr-independent-v02-b1-0443","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2748":{"id":"fr-mm-71be2df22e25572d8e151bfb74f9c89c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2755":{"id":"fr-mm-b21f01bc04f25894a115b7a17ed1c9de","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2784":{"id":"fr-mm-8fc35cf505105b549920f07a054e4ffb","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2794":{"id":"fr-mm-1bf06bb4aa0c5df88ac0b4e56333482b","oldLevel":"B1","newLevel":"A2"},"fr-flelex-2837":{"id":"fr-independent-b1-0196","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2849":{"id":"fr-independent-v02-b1-0197","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2874":{"id":"fr-independent-b1-0511","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2887":{"id":"fr-independent-b1-0375","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2958":{"id":"fr-independent-b1-0198","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2972":{"id":"fr-independent-b1-0560","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2973":{"id":"fr-independent-b1-0529","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2979":{"id":"fr-independent-v02-b1-0108","oldLevel":"B1","newLevel":"B1"},"fr-flelex-2991":{"id":"fr-independent-adv-v01-b2-0002","oldLevel":"B1","newLevel":"B2"},"fr-flelex-3006":{"id":"fr-mm-ae15af9db5e25ec78a36112624ee6b9b","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3010":{"id":"fr-independent-b1-0648","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3032":{"id":"fr-independent-b1-0136","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3038":{"id":"fr-independent-b1-0669","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3068":{"id":"fr-independent-b1-0650","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3075":{"id":"fr-mm-935ff89ae0c251b595b8f031b5bed94b","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3110":{"id":"fr-independent-v02-b1-0121","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3111":{"id":"fr-independent-v02-b1-0524","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3115":{"id":"fr-mm-9cf265763d355213966c3dfa74cf1c88","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3116":{"id":"fr-independent-v02-b1-0183","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3152":{"id":"fr-mm-84f9f6c9f9fd5639862615dabe5ae175","oldLevel":"B1","newLevel":"A1"},"fr-flelex-3207":{"id":"fr-mm-d44aec320a18521a909caef9150df493","oldLevel":"B1","newLevel":"A1"},"fr-flelex-3215":{"id":"fr-mm-500cef37f46455df8f6a7a63e1e3bfa0","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3217":{"id":"fr-mm-349a2c8d70c4561eaa31270e224e753c","oldLevel":"B1","newLevel":"A1"},"fr-flelex-3229":{"id":"fr-mm-6b5dce95b2a150298bfe597574b67a14","oldLevel":"B1","newLevel":"A1"},"fr-flelex-3231":{"id":"fr-mm-14032960fd8951f7ae7cc2c7d03d93b7","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3258":{"id":"fr-independent-v02-b1-0521","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3270":{"id":"fr-mm-7c766a37ab395aeb8e7b910dccdf7700","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3287":{"id":"fr-mm-3609e54e7c735ff2a024f629bfe0ab9a","oldLevel":"B1","newLevel":"A1"},"fr-flelex-3298":{"id":"fr-mm-20e35ba093b85af08157fff79c01a4a6","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3308":{"id":"fr-independent-b1-0562","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3330":{"id":"fr-mm-e3c27ad2f21e5b7ebfc1b9953a7c781f","oldLevel":"B1","newLevel":"A1"},"fr-flelex-3365":{"id":"fr-independent-b1-0651","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3367":{"id":"fr-independent-b1-0671","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3416":{"id":"fr-independent-v02-b1-0320","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3572":{"id":"fr-mm-339b490747305b488e568700ecdc950b","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3576":{"id":"fr-mm-12696d3c69615671b7041fa6c70c1769","oldLevel":"B1","newLevel":"A1"},"fr-flelex-3636":{"id":"fr-independent-v02-b1-0340","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3646":{"id":"fr-mm-40fe236044bd55d488b0abe4f8c6372f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3647":{"id":"fr-mm-8885f603b27b501e816c2fb1eae995f8","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3658":{"id":"fr-independent-b1-0344","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3702":{"id":"fr-mm-ab0ace542874543a96fe9fb224fb7fb5","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3731":{"id":"fr-independent-b1-0514","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3745":{"id":"fr-mm-23080562b28456f6a6ac3bf06e6a2e9d","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3772":{"id":"fr-independent-v02-b1-0531","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3784":{"id":"fr-independent-v02-b1-0366","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3788":{"id":"fr-mm-cd52e411dcd45602bbdac2030e97bcee","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3794":{"id":"fr-mm-f6bd06ce90d350c99d35cb11a29ab568","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3812":{"id":"fr-mm-5e6a2a80cdd958b0ae79edce2e92ed08","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3820":{"id":"fr-independent-v02-b1-0043","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3821":{"id":"fr-independent-b1-0630","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3831":{"id":"fr-independent-b1-0515","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3877":{"id":"fr-independent-b1-0137","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3889":{"id":"fr-mm-ab296ab78e0a5320bfc7096ea6206174","oldLevel":"B1","newLevel":"A2"},"fr-flelex-3936":{"id":"fr-independent-v02-b1-0011","oldLevel":"B1","newLevel":"B1"},"fr-flelex-3998":{"id":"fr-mm-eb7a25a65e2952ef97320f2ab5b84c3c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4064":{"id":"fr-independent-b1-0296","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4205":{"id":"fr-mm-5a146a195a69544da1068d3d46bd9839","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4274":{"id":"fr-mm-5c15330041755dbaa6989cbc8f8606fc","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4287":{"id":"fr-independent-v02-b1-0195","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4301":{"id":"fr-mm-2ae0a1d056465387847eeb12e0186da6","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4308":{"id":"fr-mm-0c266342e08f5390b3e23ef15a36c698","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4317":{"id":"fr-independent-b1-0567","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4391":{"id":"fr-independent-v02-b1-0449","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4409":{"id":"fr-independent-b1-0048","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4458":{"id":"fr-independent-v02-b1-0344","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4489":{"id":"fr-mm-2f621f337fc35bfb8e31a9f32ca8fa5e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4492":{"id":"fr-independent-b1-0463","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4493":{"id":"fr-independent-v02-b1-0124","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4498":{"id":"fr-independent-b1-0206","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4506":{"id":"fr-independent-b1-0692","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4540":{"id":"fr-mm-20001c8b8c0c5b02b41dcf9090f4bd45","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4591":{"id":"fr-mm-310380b40a1355dca7d79bf23bbc9738","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4593":{"id":"fr-independent-b1-0634","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4632":{"id":"fr-mm-51d5da72895654508b99cfd781c9fa69","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4680":{"id":"fr-independent-b1-0693","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4691":{"id":"fr-mm-7e1d84bf042259859791949715f72432","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4702":{"id":"fr-mm-0d666c64575053068b446ceb1e33f02d","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4713":{"id":"fr-independent-v02-b1-0115","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4729":{"id":"fr-independent-adv-v01-b2-0728","oldLevel":"B1","newLevel":"B2"},"fr-flelex-4748":{"id":"fr-mm-a8265b5177d0559bbf2feef17b13782e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4766":{"id":"fr-mm-4282cfd959f2562ea81e8810e046d20b","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4775":{"id":"fr-mm-7b92416121ac5829bdc77cfea8e6d6b3","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4829":{"id":"fr-mm-3db391d8a416509cb2705e2cd5320c6f","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4831":{"id":"fr-independent-b1-0311","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4842":{"id":"fr-mm-585fd221af7c5729b9df784813fcd18e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4851":{"id":"fr-mm-3c496667fa0b5c69906cb31566aa6aca","oldLevel":"B1","newLevel":"A2"},"fr-flelex-4861":{"id":"fr-independent-b1-0637","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4886":{"id":"fr-independent-v02-b1-0459","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4907":{"id":"fr-independent-b1-0208","oldLevel":"B1","newLevel":"B1"},"fr-flelex-4925":{"id":"fr-mm-0e5d3fdb13e257708d9e2676e71f94f0","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5007":{"id":"fr-mm-68244688ffa650919a6186706777c51c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5060":{"id":"fr-independent-v02-b1-0132","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5067":{"id":"fr-mm-5259945f42285729aee861a082592084","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5072":{"id":"fr-mm-78c198339678559bb18d12c6f7118d02","oldLevel":"B1","newLevel":"A1"},"fr-flelex-5073":{"id":"fr-independent-adv-v01-b2-1014","oldLevel":"B1","newLevel":"B2"},"fr-flelex-5135":{"id":"fr-mm-12a2766277e85cdca66a5418985074f9","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5143":{"id":"fr-independent-v02-b1-0355","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5147":{"id":"fr-mm-928f2e360c86507fa0a0d8324557e7a2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5149":{"id":"fr-mm-95bcb49916f95d0db453e5d25d2ad8e2","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5182":{"id":"fr-mm-6c08e58810025c65b5c22acbf682601e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5201":{"id":"fr-independent-b1-0138","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5216":{"id":"fr-mm-ed46e9fa5c1d5b499751f790b2174fbc","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5225":{"id":"fr-independent-v02-b1-0334","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5236":{"id":"fr-independent-b1-0017","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5273":{"id":"fr-independent-v02-b1-0206","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5296":{"id":"fr-mm-f953b5e50db05a22bd0641f6336170df","oldLevel":"B1","newLevel":"A1"},"fr-flelex-5317":{"id":"fr-independent-v02-b1-0348","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5329":{"id":"fr-independent-v02-b1-0356","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5407":{"id":"fr-independent-b1-0533","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5453":{"id":"fr-mm-442b93b7cddb52c58483062b13b25124","oldLevel":"B1","newLevel":"A1"},"fr-flelex-5455":{"id":"fr-mm-76f1adf8ab6b55d0838e5a161544e917","oldLevel":"B1","newLevel":"A1"},"fr-flelex-5531":{"id":"fr-mm-56e4d37c1bd05853a8a32f9049815c3e","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5554":{"id":"fr-mm-f0b8ac18339a5ae1b04b0632bbfc6a20","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5556":{"id":"fr-mm-7f2dcb7848b259a8afc088d786008243","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5577":{"id":"fr-independent-b1-0211","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5665":{"id":"fr-mm-831d72c7b2d759b893d0542fb701ffe4","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5698":{"id":"fr-mm-1f183d2f7d1758779b55b09e155db9fd","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5734":{"id":"fr-mm-574e7224cbf9593c8d6582f21950e148","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5767":{"id":"fr-independent-b1-0535","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5822":{"id":"fr-mm-23a9a580e85d594ab0daec0d2e63fcd2","oldLevel":"B1","newLevel":"A1"},"fr-flelex-5881":{"id":"fr-independent-adv-v01-b2-0731","oldLevel":"B1","newLevel":"B2"},"fr-flelex-5906":{"id":"fr-mm-b9be8a4c361451fb92074d9e3debb246","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5927":{"id":"fr-mm-aa056cf1cd2a51e5b6a7333348d164f6","oldLevel":"B1","newLevel":"A2"},"fr-flelex-5958":{"id":"fr-independent-b1-0348","oldLevel":"B1","newLevel":"B1"},"fr-flelex-5991":{"id":"fr-mm-7e69ff1363dc5957aee7c6ba479c18e5","oldLevel":"B1","newLevel":"A2"},"fr-flelex-6012":{"id":"fr-independent-v02-b1-0104","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6063":{"id":"fr-independent-b1-0214","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6211":{"id":"fr-independent-b1-0216","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6217":{"id":"fr-mm-87f701ca5c74519ab9544cb90166f1c0","oldLevel":"B1","newLevel":"A2"},"fr-flelex-6339":{"id":"fr-mm-3f39f2be299e54f1910416bc976aa582","oldLevel":"B1","newLevel":"A2"},"fr-flelex-6362":{"id":"fr-independent-b1-0639","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6398":{"id":"fr-independent-v02-b1-0514","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6482":{"id":"fr-independent-b1-0699","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6505":{"id":"fr-mm-1a46907607265e34b1738594e2f62ffc","oldLevel":"B1","newLevel":"A2"},"fr-flelex-6536":{"id":"fr-independent-b1-0416","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6562":{"id":"fr-independent-b1-0222","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6568":{"id":"fr-independent-b1-0312","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6613":{"id":"fr-independent-b1-0700","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6661":{"id":"fr-independent-b1-0226","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6685":{"id":"fr-independent-b1-0602","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6695":{"id":"fr-independent-b1-0069","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6745":{"id":"fr-independent-v02-b1-0323","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6804":{"id":"fr-independent-v02-b1-0510","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6805":{"id":"fr-independent-v02-b1-0268","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6922":{"id":"fr-independent-v02-b1-0054","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6964":{"id":"fr-independent-b1-0110","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6968":{"id":"fr-independent-v02-b1-0134","oldLevel":"B1","newLevel":"B1"},"fr-flelex-6975":{"id":"fr-independent-v02-b1-0429","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7025":{"id":"fr-mm-12b981c4ed5a59d8a3cace047d34691b","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7027":{"id":"fr-mm-00f848c26e655b9db1a05d2658e0d2a0","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7051":{"id":"fr-independent-v02-b1-0533","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7079":{"id":"fr-independent-adv-v01-c1-0549","oldLevel":"B1","newLevel":"C1"},"fr-flelex-7136":{"id":"fr-independent-b1-0021","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7140":{"id":"fr-mm-b05a49601321549e99bd4eb545bc4a52","oldLevel":"B1","newLevel":"A1"},"fr-flelex-7193":{"id":"fr-mm-45acc69ff8215d73ac1d84bb7b198449","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7302":{"id":"fr-mm-1f644e2eeab45e4ea2cd910307e7bc00","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7366":{"id":"fr-mm-926a050437855edaa3e5388989021803","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7389":{"id":"fr-mm-1e0040f59f565fecbb08afa0fd43d1c9","oldLevel":"B1","newLevel":"A1"},"fr-flelex-7394":{"id":"fr-mm-871fb2a028a250be847bfa9ca74aa104","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7424":{"id":"fr-independent-v02-b1-0318","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7444":{"id":"fr-independent-b1-0306","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7490":{"id":"fr-mm-c27b749f7460580db9610a586fcb312c","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7514":{"id":"fr-mm-e863610f85245e968f2e61a9571cc792","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7570":{"id":"fr-mm-36f70fe4bec75097b2c987e729eecdb4","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7626":{"id":"fr-mm-a7086a472458543dafc33412dc3ed47d","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7701":{"id":"fr-mm-de138cae1cd651bd9061ea55f34ddee9","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7722":{"id":"fr-independent-v02-b1-0538","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7750":{"id":"fr-independent-b1-0476","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7815":{"id":"fr-independent-b1-0677","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7821":{"id":"fr-mm-f5c7097d8a27586d83b6461beb62117e","oldLevel":"B1","newLevel":"A1"},"fr-flelex-7898":{"id":"fr-mm-4b12176a92c75fb48c8b98385c33f145","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7926":{"id":"fr-mm-b8d5fac44b535dfc8f50ebec6d924184","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7951":{"id":"fr-mm-9373315415835efbb075667ffd02b1b9","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7978":{"id":"fr-independent-v02-b1-0112","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7987":{"id":"fr-mm-dbaf1ba3f9c651269d5939b77e88fb74","oldLevel":"B1","newLevel":"A2"},"fr-flelex-7988":{"id":"fr-independent-v02-b1-0365","oldLevel":"B1","newLevel":"B1"},"fr-flelex-7996":{"id":"fr-independent-b1-0143","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8008":{"id":"fr-mm-8ed78672aae053668b93f9416567134d","oldLevel":"B1","newLevel":"A2"},"fr-flelex-8036":{"id":"fr-independent-v02-b1-0247","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8118":{"id":"fr-independent-v02-b1-0539","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8145":{"id":"fr-mm-acce0e798e1657af95cd54a052a3afaf","oldLevel":"B1","newLevel":"A1"},"fr-flelex-8152":{"id":"fr-independent-b1-0537","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8187":{"id":"fr-independent-v02-b1-0541","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8191":{"id":"fr-mm-8de96e7b61405e47920d5307d8f5e5eb","oldLevel":"B1","newLevel":"A2"},"fr-flelex-8307":{"id":"fr-mm-d5f7518cc71556f386add1393dc6985d","oldLevel":"B1","newLevel":"A2"},"fr-flelex-8321":{"id":"fr-independent-b1-0023","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8323":{"id":"fr-mm-deb8d896c396536a83489c358f891cfa","oldLevel":"B1","newLevel":"A1"},"fr-flelex-8330":{"id":"fr-mm-fdb1e34ee52e599e8b675cce40cb03f1","oldLevel":"B1","newLevel":"A1"},"fr-flelex-8335":{"id":"fr-mm-d95aa9762aaa5ab0bc451481679a53b6","oldLevel":"B1","newLevel":"A2"},"fr-flelex-8355":{"id":"fr-independent-b1-0388","oldLevel":"B1","newLevel":"B1"},"fr-flelex-8385":{"id":"fr-independent-adv-v01-b2-0065","oldLevel":"B1","newLevel":"B2"}});

const frLegacyDictionary = (() => {
  const inverse=Object.fromEntries(Object.entries(frLegacyApprovedAliases).map(([id,v])=>[v.id,id]));
  const busy=(id,s)=>!!s.learningPending?.[id]||Object.values(s.learningSessions??{}).some(u=>!!u&&u.phase!=="complete"&&
      (u.ids?.includes(id)||u.queue?.includes(id)||Object.hasOwn(u.records??{},id)||u.current?.cardId===id));
  function allowed(old,s){
    const pair=frLegacyApprovedAliases[old];
    if(!pair||!s.history?.[old]||s.history?.[pair.id]||busy(old,s)||busy(pair.id,s))return false;
    const target=builtInById.get(pair.id);
    // Fail closed on held, missing or non-original targets.
    return !!target&&target.language==="fr"&&target.source==="Mots & Moka"&&canStudy(target)&&target.level===pair.newLevel;
  }
  function suppressFresh(target,s){
    const old=inverse[target];
    // Existing target sessions and pending cards retain their original routes;
    // only newly drawn canonical duplicates are suppressed.
    return !!old&&!!s.history?.[old]&&!s.history?.[target]&&builtInById.get(target)?.language==="fr";
  }
  function project(raw,s){
    if(!raw||raw.language!=="fr"||!allowed(raw.id,s))return raw;
    const pair=frLegacyApprovedAliases[raw.id],target=builtInById.get(pair.id);
    return {...target,id:raw.id,level:raw.level,frDictionaryTarget:pair.id};
  }
  function gradeAliases(s){
    if(s.language!=="fr")return [];
    return Object.entries(frLegacyApprovedAliases).filter(([old,p])=>p.newLevel===s.levels.fr&&p.oldLevel!==p.newLevel&&allowed(old,s))
      .map(([old])=>project(builtInById.get(old),s));
  }
  return {allowed,suppressFresh,project,gradeAliases};
})();

// Vocabulary is fixed after startup; navigation need only scan the chosen language.
const builtInByLanguage = builtIn.reduce((groups, card) => {
  (groups[card.language] ??= []).push(card);
  return groups;
}, Object.create(null));
let page = "today";
let session = null;

let editingPlan = false;
let checkingAccount = true;
let accountPlanStatus = "";
let verbQuery = "";
let returnWord = null;
let verbBackState = null;
const menu = { today: "背单词", words: "词库", review: "复习", training: "训练" };
const menuIcons = { today: "★", words: "▤", review: "◷", training: "◇" };
const spellingKeys = {
  fr: "à â æ ç é è ê ë î ï ô œ ù û ü ÿ ’",
  it: "à è é ì î ò ó ù ’",
  de: "ä ö ü ß Ä Ö Ü",
  es: "á é í ó ú ü ñ",
};
const intervals = [1, 3, 7, 14, 30, 60];

function introducedDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return Date.UTC(year, month, day);
}

function reviewTime(entry) {
  if (Number.isFinite(entry.reviewedAt)) return entry.reviewedAt;
  const date = new Date(entry.due);
  date.setDate(date.getDate() - intervals[entry.step]);
  return date.getTime();
}

function mergeStudyHistory(current, stored = {}) {
  const history = new Map(Object.entries(stored ?? {}));
  for (const [id, entry] of Object.entries(current)) {
    const other = history.get(id);
    if (!other) {
      history.set(id, entry);
      continue;
    }
    const earliest = firstIntroduction(entry, other);
    const entryIsInitial = entry.classroomIntro && entry.reviewedAt === entry.classroomIntro.at;
    const otherIsInitial = other.classroomIntro && other.reviewedAt === other.classroomIntro.at;
    // A classroom introduction can add a card, but it cannot replace a review from another device.
    const latest = entryIsInitial && otherIsInitial ? earliest
      : entryIsInitial ? other : otherIsInitial ? entry
      : reviewTime(entry) > reviewTime(other) ? entry : other;
    const merged = { ...latest, introduced: earliest.introduced };
    if (earliest.introducedAt !== undefined) merged.introducedAt = earliest.introducedAt;
    else delete merged.introducedAt;
    if (earliest.classroomIntro) merged.classroomIntro = earliest.classroomIntro;
    else delete merged.classroomIntro;
    if (entry.consolidatedOn === earliest.introduced || other.consolidatedOn === earliest.introduced) {
      merged.consolidatedOn = earliest.introduced;
    } else delete merged.consolidatedOn;
    history.set(id, merged);
  }
  return Object.fromEntries(history);
}

function firstIntroduction(entry, other) {
  const difference = introducedDate(entry.introduced) - introducedDate(other.introduced);
  if (difference) return difference < 0 ? entry : other;
  const entryTime = entry.classroomIntro?.at ?? entry.introducedAt;
  const otherTime = other.classroomIntro?.at ?? other.introducedAt;
  if (entryTime !== undefined && otherTime !== undefined && entryTime !== otherTime) {
    return entryTime < otherTime ? entry : other;
  }
  // Keep the non-classroom origin when a legacy same-day record has no introduction time.
  if (Boolean(entry.classroomIntro) !== Boolean(other.classroomIntro)) return entry.classroomIntro ? other : entry;
  return other;
}

function mergeClassroomProgress(current = {}, stored = {}) {
  const progress = { ...stored };
  for (const [id, lesson] of Object.entries(current)) {
    const previous = progress[id] ?? {};
    const answers = { ...previous.answers };
    for (const [question, answer] of Object.entries(lesson.answers ?? {})) {
      if (answer.at >= (answers[question]?.at ?? 0)) answers[question] = answer;
    }
    const linkedCardIds = [...new Set([...(previous.linkedCardIds ?? []), ...(lesson.linkedCardIds ?? [])])].sort();
    progress[id] = {
      completedAt: Math.max(lesson.completedAt ?? 0, previous.completedAt ?? 0),
      ...(lesson.linkedCardIds || previous.linkedCardIds ? { linkedCardIds } : {}),
      answers
    };
  }
  return progress;
}

function persistStudyState(update = current => current) {
  try {
    const raw = localStorage.getItem(activeStorageKey);
    let saved;
    try {
      saved = JSON.parse(raw);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
    }
    const stored = update({
      ...state,
      history: mergeStudyHistory(state.history, saved?.history),
      learningSessions: { ...state.learningSessions, ...saved?.learningSessions },
      learningPending: { ...state.learningPending, ...saved?.learningPending },
      classroomProgress: mergeClassroomProgress(state.classroomProgress, saved?.classroomProgress)
    });
    localStorage.setItem(activeStorageKey, JSON.stringify(stored));
    state = stored;
    try { checkIn.observe(); } catch {}
    return true;
  } catch {
    storageError = true;
    return false;
  }
}

function save() {
  persistStudyState();
  globalThis.scheduleProgressSync?.();
}

function escapeHtml(value = "") {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

function fullSentence(card) {
  if (card.example) return card.example;
  if (!card.sentence) return "";
  if (card.clozeAnswer) return card.sentence.replace("___", () => card.clozeAnswer);
  const firstWord = card.term.match(/^(le |la |il |i |les |l’)/i);
  const term = firstWord && !card.custom ? card.term.slice(firstWord[0].length) : card.term;
  return card.sentence.replace("___", () => term);
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function dayKey(date) {
  return [date.getFullYear(), date.getMonth(), date.getDate()].join("-");
}

function reviewDate(date, step) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  next.setDate(next.getDate() + intervals[step]);
  return next.getTime();
}

function newStudyEntry(now) {
  return { step: 0, introduced: dayKey(now), introducedAt: now.getTime(), due: reviewDate(now, 0), reviewedAt: now.getTime() };
}

function completeClassroomLesson(id, cardIds) {
  const now = new Date();
  const at = now.getTime();
  const saved = persistStudyState(current => {
    const previous = current.classroomProgress[id] ?? {};
    const linkedCardIds = new Set(previous.linkedCardIds);
    for (const cardId of cardIds) {
      if (linkedCardIds.has(cardId)) continue;
      if (!current.history[cardId]) {
        current.history[cardId] = { ...newStudyEntry(now), classroomIntro: { lessonId: id, at } };
      }
      linkedCardIds.add(cardId);
    }
    current.classroomProgress[id] = { ...previous, completedAt: previous.completedAt || at, linkedCardIds: [...linkedCardIds].sort() };
    return current;
  });
  if (!saved) return false;
  globalThis.scheduleProgressSync?.();
  return true;
}

function isDue(progress, day, now) {
  return progress && progress.introduced !== day && progress.due <= now;
}

function needsConsolidation(progress, day) {
  return progress?.introduced === day && progress.consolidatedOn !== day;
}

// Retired German C2 history/custom data remains stored but is never scheduled.
function germanCardAvailable(card) {
  return card.language !== "de" || (courseLevels.de.includes(card.level) && !(card.level === "C2" && !card.independentGermanA1A2 && !card.germanAdvancedCustom));
}
function canStudy(card) {
  if (!germanCardAvailable(card) || frenchG2Unavailable(card)) return false;
  if (card.custom) return true;
  if (card.language === "it") {
    // Keep unreconciled advanced examples and their review history, but exclude them from new draws.
    if (["C1", "C2"].includes(italianG1PreviousLevels.get(card.id) ?? card.level) && !card.clozeAnswer) return false;
    return card.source === "KELLY" || card.source === "Mots & Moka";
  }
  if (card.independentA2V03) return true;
  if (card.language === "fr" && card.level === "A2") {
    return card.source === "FLELex" && flelexA2.includes(card.lemma ?? card.term.replace(/^(le |la |l’)/, ""));
  }
  return true;
}

// Keep old French A2 IDs resolvable. v0.3 aliases were not verified for sense equivalence.
function legacyFrenchA2(card) {
  return card.language === "fr" && card.level === "A2" &&
    !card.custom && !card.independentA2V03 && card.source !== "课堂词汇" && !card.id.startsWith("fr-classroom-");
}

// Do not alias spelling/lemma overlaps or move a learner’s old progress.
function legacyFrenchB1(card) {
  return card.language === "fr" && card.level === "B1" && !card.custom &&
    !card.independentB1R2 && card.source !== "课堂词汇" && !card.id.startsWith("fr-classroom-");
}

// Historic B2 IDs stay resolvable; there is no alias or migration of progress.
function legacyFrenchB2(card) {
  return card.language === "fr" && card.level === "B2" && !card.custom &&
    !card.independentB2R1 && card.source !== "课堂词汇" && !card.id.startsWith("fr-classroom-");
}

// The introductory classroom's cards are shared across levels in this
// language only. The history flag also covers existing deck cards first
// introduced by an introductory lesson.
const beginnerClassroomReviewIds = new Set(
  [...classroomVocabularyCards, ...frenchLessonCards].map(card => card.id));
function isBeginnerReviewCard(card, history = state.history) {
  return beginnerClassroomReviewIds.has(card.id) || card.level === "Pre-A1" ||
    Boolean(history[card.id]?.classroomIntro);
}
function reviewCardInScope(card, current = state) {
  return Boolean(card && germanCardAvailable(card) && !frenchG2Unavailable(card) && card.language === current.language &&
    (card.level === current.levels[current.language] || isBeginnerReviewCard(card, current.history)));
}
function reviewStillDue(card, history = state.history, now = new Date()) {
  const progress = history[card.id], day = dayKey(now);
  return needsConsolidation(progress, day) || isDue(progress, day, now.getTime());
}

function selections() {
  const languageCards = [...state.custom, ...(builtInByLanguage[state.language] ?? [])].filter(card =>
    card.language === state.language && germanCardAvailable(card) && (independentFrenchA1Enabled || !card.independentA1V4) &&
    (independentFrenchA2Enabled || !card.independentA2V03 || state.history[card.id] || state.learningPending[card.id]) &&
    (independentFrenchB1Enabled || !card.independentB1R2 || state.history[card.id] || state.learningPending[card.id]));
  const now = new Date();
  const day = dayKey(now);
  const level = state.levels[state.language];
  let seenToday = 0;
  const pendingConsolidation = [], due = [], reviewedToday = [], parkedHistory = [];
  for (const card of languageCards) {
    const progress = state.history[card.id];
    // Classroom words are reviewable, but do not shorten a vocabulary session.
    if (progress?.introduced === day && card.level === level && !progress.classroomIntro) seenToday++;
    if (card.level === level && (progress || state.learningPending[card.id]) && frenchG2Unavailable(card)) parkedHistory.push(card);
    // Cards without progress never appear in any of the three review results.
    if (!progress || !reviewCardInScope(card)) continue;
    if (needsConsolidation(progress, day)) pendingConsolidation.push(card);
    if (isDue(progress, day, now.getTime())) due.push(card);
    if (progress.consolidatedOn === day || (progress.introduced !== day && Number.isFinite(progress.reviewedAt) &&
      dayKey(new Date(progress.reviewedAt)) === day)) reviewedToday.push(card);
  }
  const selected = languageCards.filter(card => card.level === level &&
    !frenchG2Unavailable(card) && !italianG1Archive.has(card.id) &&
    (!legacyFrenchG2(card) || state.history[card.id] || state.learningPending[card.id]) &&
    (!legacyFrenchB2(card) || state.history[card.id] || state.learningPending[card.id]) &&
    (!independentFrenchA2Enabled || !legacyFrenchA2(card) || state.history[card.id] || state.learningPending[card.id]) &&
    (!independentFrenchB1Enabled || !legacyFrenchB1(card) || state.history[card.id] || state.learningPending[card.id])).sort((a, b) => Number(Boolean(b.source)) - Number(Boolean(a.source)));
  const studyCards = selected.filter(canStudy);
  const deferred = selected.filter(card => state.learningPending[card.id] && !state.history[card.id] &&
    (canStudy(card) || legacyFrenchG2(card) || (independentFrenchA2Enabled && legacyFrenchA2(card)) ||
      (independentFrenchB1Enabled && legacyFrenchB1(card)) || legacyFrenchB2(card)));
  const eligible = studyCards.filter(card => !state.history[card.id] && !state.learningPending[card.id] &&
    (independentFrenchA2Enabled ? !legacyFrenchA2(card) : !card.independentA2V03) &&
    (independentFrenchB1Enabled ? !legacyFrenchB1(card) : !card.independentB1R2) && !legacyFrenchB2(card) && !legacyFrenchG2(card) && !frLegacyDictionary.suppressFresh(card.id,state));
  const eligibleById = new Map(eligible.map(card => [card.id, card]));
  const batchKey = [day, state.language, level].join("/") +
    (state.language === "fr" && level === "B2" ? "/r1" : "") +
    (state.language === "fr" && independentFrenchG2Enabled && ["C1", "C2"].includes(level) ? "/g2" : "") +
    (independentFrenchA2Enabled && state.language === "fr" && level === "A2" ? "/v03" : "") +
    (independentFrenchB1Enabled && state.language === "fr" && level === "B1" ? "/r2" : "");
  const relevelDraw = germanG1V13Active && state.language === "de";
  const drawKey = batchKey + (relevelDraw ? germanG1V13ScopeSuffix : "");
  state.dailyDraws ??= {};
  // The target is for vocabulary study; classroom completions still enter review.
  const remaining = Math.max(0, state.dailyGoal - seenToday);
  // Migrate eligible current-day legacy picks, prioritising this old level's
  // draw. Old keys are never deleted or overwritten, including on rollback.
  const savedDraw = state.dailyDraws[drawKey] ?? (relevelDraw
    ? [level, ...courseLevels.de.filter(other => other !== level)].flatMap(oldLevel =>
      state.dailyDraws[[day, "de", oldLevel].join("/")] ?? []) : []);
  const pending = [...new Set(savedDraw.filter(id => eligibleById.has(id)))];
  if (relevelDraw && !Object.hasOwn(state.dailyDraws, drawKey) && pending.length) {
    state.dailyDraws[drawKey] = pending;
    save();
  }
  if (pending.length < remaining && pending.length < eligible.length) {
    const alreadyDrawn = new Set(pending);
    const extra = shuffle(eligible.filter(card => !alreadyDrawn.has(card.id))).slice(0, remaining - pending.length);
    pending.push(...extra.map(card => card.id));
    state.dailyDraws[drawKey] = pending;
    save();
  }
  return {
    languageCards,
    selected,
    parkedHistory,
    learned: selected.filter(card => state.history[card.id]),
    pendingConsolidation,
    due,
    hasStudyCards: studyCards.length > 0,
    goalReached: remaining === 0,
    reviewedToday,
    extraAvailable: eligible,
    seenToday,
    deferred,
    fresh: pending.slice(0, remaining).map(id => eligibleById.get(id))
  };
}

const trainingRoundSize = 10;

function trainingCandidates(learned, excluded = new Set()) {
  return learned.filter(card => !frenchG2Unavailable(card) && !excluded.has(card.id));
}

function begin(cards) {
  if (!cards.length) return;
  cards=cards.map(c=>frLegacyDictionary.project(c,state));
  stopStudySounds();
  // Wrong answers may rejoin the queue; immutable round membership excludes them too.
  session = { queue: [...cards], roundIds: new Set(cards.map(card => card.id)), total: cards.length,
    completed: 0, skipped: 0, answer: null, wrong: new Set() };
  prepareQuestion();
  render();
}

function prepareQuestion() {
  const card = session.queue[0];
  Object.assign(session, { answer: null, mode: "", solution: "", options: [], targetHint: "",
    listening: false, spelling: false, recall: false, cloze: false, unavailable: false });
  if (!card) return;
  if (frenchG2Unavailable(card)) {
    session.unavailable = true;
    return;
  }
  const locale = MokaLocale.get();
  const meaning = learningMeaning(card, locale).trim();
  const candidates = card.quickAdd ? selections().languageCards : card.independentGermanA1A2 ? independentGermanA1A2 :
    card.independentItalianAdvanced ? independentItalianAdvanced :
    card.independentSpanishA1 ? independentSpanishA1 :
    card.independentSpanishB1 ? independentSpanishB1 :
    card.independentSpanishA2 ? independentSpanishA2 :
    card.independentSpanishC2 ? independentSpanishC2 :
    card.independentSpanishC1 ? independentSpanishC1 :
    card.independentSpanishB2 ? independentSpanishB2 :
    card.independentFrenchG2 ? independentFrenchG2Cards :
    card.independentB2R1 ? independentFrenchB2R1 :
    card.independentB1R2 ? independentFrenchB1R2 :
    card.independentA2V03 ? independentFrenchA2V03 :
    card.independentA1V4 ? independentFrenchA1V4 : selections().languageCards;
  const cohort = candidates.filter(other => quizCohort(card, other));
  const meaningLocale = card.quickAdd ? quickAddMeaningLocale(card, locale) : locale;
  const hasAudio = Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
  const slot = (session.completed + (session.skipped || 0)) % 4;
  const spellingSlot = slot === 3 || (session.total < 4 && slot === session.total - 1);
  const primary = slot === 1 && meaning && hasAudio ? "listenMeaning" :
    slot === 2 && meaning ? "meaningWord" : card.picture ? "pictureWord" : "cloze";
  const setSpelling = () => {
    // Don't turn an ambiguous translation into an unfair open-answer question.
    if (germanB1B2Special(card) || card.frDictionaryTarget) return false;
    const openAnswerPool = card.independentGermanA1A2 ? independentGermanA1A2 :
      independentFrenchG2Enabled && (card.independentFrenchG2 || card.independentB2R1)
      ? frenchAdvancedQuizArchive.filter(other => !frenchG2Unavailable(other))
      : card.independentItalianAdvanced ? builtIn.filter(other => other.language === "it" && ["C1", "C2"].includes(other.level))
      : card.independentSpanishC2 ? spanishC2OpenAnswerArchive : card.independentSpanishC1 ? spanishC1OpenAnswerArchive : card.independentSpanishB2 ? spanishB2OpenAnswerArchive : cohort;
    if (!meaning || openAnswerPool.some(other => other.id !== card.id && quizEquivalent(card, other, "meaningWord"))) return false;
    const germanCloze = card.germanCategory && learningCloze(card);
    session.spelling = true;
    session.mode = "spelling";
    session.cloze = Boolean(germanCloze);
    session.solution = germanCloze ? germanCloze.answer : card.term;
    session.targetHint = germanCloze ? germanInitials(session.solution) : "";
    return true;
  };
  if (spellingSlot && setSpelling()) return;
  const modes = new Set([primary, "meaningWord", "wordMeaning", "cloze"]);
  for (const mode of modes) {
    const target = mode === "cloze" ? learningCloze(card)?.answer : card.term;
    const hint = target && ["cloze", "meaningWord"].includes(mode) &&
      ["synonyms", "argumentation"].includes(card.germanCategory) ? germanInitials(target) : "";
    const question = learningQuestion(mode, card, cohort, meaningLocale,
      option => !hint || germanInitials(option) !== hint);
    if (!question) continue;
    Object.assign(session, { mode, solution: question.answer, options: question.options,
      targetHint: hint, listening: mode === "listenMeaning", recall: mode === "meaningWord",
      cloze: mode === "cloze" });
    return;
  }
  if (!setSpelling()) session.unavailable = true;
}

function germanInitials(expression) {
  return expression.split(/\s+/).map(word => word.match(/\p{L}/u)?.[0].toLowerCase()).filter(Boolean).join(" · ");
}

function wordAudioButton(card) {
  return `<button type="button" data-say="${escapeHtml(card.frDictionaryTarget ?? card.id)}" aria-label="播放 ${escapeHtml(card.term)} 的发音" class="word-play"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4Q6 2 8 3L21 11Q23 12 21 13L8 21Q6 22 6 20Z"/></svg></button>`;
}

// Display-only provenance: retain legacy source, identity and level data as-is.
const vocabularySourceRegistry = new Map([
  ["KELLY", { link: "https://ssharoff.github.io/kelly/", license: "CC BY-NC-SA 2.0",
    licenseLink: "https://creativecommons.org/licenses/by-nc-sa/2.0/", regraded: true }],
  ["FLELex", { link: "https://cental.uclouvain.be/cefrlex/flelex/download/", license: "CC BY-NC-SA 4.0",
    licenseLink: "https://creativecommons.org/licenses/by-nc-sa/4.0/", legacy: true }]
]);
// This list is verified by the published datasets, not by a language, a level or a card's spelling.
// Future reviewed imports may explicitly supply sourceProvenance: "verified-original".
const verifiedOriginalVocabularyIds = new Set([
  ...importedItalianAdvancedCards, ...independentItalianAdvanced, ...independentSpanishA1, ...independentSpanishB1, ...independentSpanishA2, ...independentSpanishB2, ...independentSpanishC1, ...independentSpanishC2,
  ...independentFrenchA1V4, ...independentFrenchA2V03, ...independentFrenchB1R2,
  ...independentFrenchB2R1, ...independentFrenchG2Cards, ...independentGermanA1A2
].filter(card => card.source === "Mots & Moka").map(card => card.id));

function vocabularyAttribution(card, locale = state.meaningLocale) {
  if(card.frDictionaryTarget){
    const current=builtInById.get(card.frDictionaryTarget),old=builtInById.get(card.id);
    return vocabularyAttribution(current,locale)+'<div class="card-source"><details><summary>'+(locale==="en"?"Previous card source":"原词卡来源")+'</summary>'+vocabularyAttribution(old,locale)+'</details></div>';
  }
  if (card.custom) return "";
  const english = locale === "en";
  const l = (zh, en) => english ? en : zh;
  const source = typeof card.source === "string" ? card.source.trim() : "";
  const entry = vocabularySourceRegistry.get(source);
  const row = (key, value) => `<span class="card-source-line"><span>${key}</span> ${value}</span>`;
  const link = (url, label) => `<a href="${url}">${escapeHtml(label)}</a>`;
  const container = (kind, body) => `<p class="card-source" data-provenance="${kind}" lang="${english ? "en" : "zh-CN"}">${body}</p>`;
  const licenceLabel = l("来源与授权", "Sources & licences");
  const sourceGuide = link("./copyright.html#vocabulary-method", licenceLabel);
  if (entry) {
    const status = entry.regraded ? l("Mots &amp; Moka · 项目分级", "Mots &amp; Moka · Project grading")
      : entry.legacy ? l("旧版词卡", "Legacy vocabulary card") : "";
    const header = status ? `<span class="card-source-line">${status}</span>` : "";
    const attribution = row(l("词表来源：", "Word list:"), `${link(entry.link, source)} · ${link(entry.licenseLink, entry.license)}`);
    const cardEditor = row(l("教学整理：", "Teaching edits:"), "Mots &amp; Moka");
    return `<div class="card-source" data-provenance="third-party" lang="${english ? "en" : "zh-CN"}">
      <details class="card-source-details"><summary>${licenceLabel}</summary>${header}${attribution}${cardEditor}</details></div>`;
  }
  if (source === "Mots & Moka" &&
      (verifiedOriginalVocabularyIds.has(card.id) || card.sourceProvenance === "verified-original")) {
    const header = l("Mots &amp; Moka · 自主词库", "Mots &amp; Moka · Original vocabulary");
    if (card.language === "fr" || (card.language === "it" && card.independentItalianAdvanced)) {
      return container("original", l("Mots &amp; Moka · 自主选编与分级", "Mots &amp; Moka · Independently selected and graded") + " · " + sourceGuide);
    }
    return container("original", card.language === "it" ? header + " · " + sourceGuide : header);
  }
  if (source === "课堂词汇") return container("classroom", l("课堂词汇", "Classroom vocabulary"));
  return container("unverified", source
    ? row(l("资料标注：", "Source label:"), `${escapeHtml(source)} · ${l("来源待核实", "provenance unverified")}`)
    : l("来源未标注", "Source not recorded"));
}

function dictionaryVocabularyAttribution(locale = MokaLocale.get()) {
  const english = locale === "en";
  return `<p class="card-source dictionary-source" lang="${english ? "en" : "zh-CN"}"><a href="./copyright.html#vocabulary-method">${english ? "Vocabulary sources & licences" : "词库来源与授权"}</a></p>`;
}

function independentA1GenderAttr(card) {
  if (!card.independentA1V4 && !card.independentA2V03 && !card.independentB1R2 && !card.independentB2R1 && !card.independentFrenchG2 && !card.independentSpanishA1 && !card.independentSpanishB1 && !card.independentSpanishA2 && !card.independentSpanishB2 && !card.independentSpanishC1 && !card.independentSpanishC2) return "";
  const label = { 阳性: "masculine", 阴性: "feminine", 阴性或阳性: "both" }[card.gender];
  return label ? ' data-fr-a1-gender="' + label + '"' : "";
}

function cardMetadata(card, locale = state.meaningLocale) {
  const pos = normalizedPos(card.pos);
  const bilingual = locale === "en" ? 1 : 0;
  const genderLabels = { 阳性: "masculine", 阴性: "feminine", 中性: "neuter", 阴性或阳性: "masculine or feminine" };
  const existingGender = (!pos || pos === "noun" || pos === "proper") &&
    (card.gender || nounGenders[card.language]?.[card.term]);
  const gender = existingGender && (bilingual ? genderLabels[existingGender] ?? existingGender : existingGender);
  const composite = (card.independentA1V4 || card.independentA2V03 || card.independentB1R2) && {
    determiner_or_pronoun: ["限定词／代词", "determiner / pronoun"],
    preposition_or_pronoun: ["介词／代词", "preposition / pronoun"],
    interjection_or_formula: ["感叹词／惯用语", "interjection / formula"],
    ordinal_or_adjective: ["序数词／形容词", "ordinal / adjective"],
    numeral_or_determiner: ["数词／限定词", "numeral / determiner"],
    determiner_or_numeral: ["限定词／数词", "determiner / numeral"]
  }[card.teachingPos];
  const part = (composite || posLabels[pos])?.[bilingual];
  const label = part && gender ? `${part} (${gender})` : part || gender;
  const pronunciation = card.ipa || (!card.germanCategory && pronunciations[card.language]?.[card.term]);
  return [label, pronunciation && `/${pronunciation}/`].filter(Boolean).join(" · ");
}

function conjugationPreviewAvailable(card) {
  const pos = normalizedPos(card.pos);
  return Boolean((pos === "verb" || !card.pos) && verbTables[card.language]?.verbs &&
    Object.hasOwn(verbTables[card.language].verbs, normalizeVerb(card.term)));
}
function conjugationPreviewLink(card, locale) {
  return conjugationPreviewAvailable(card) ? `<button type="button" class="wide" data-verb-preview="${escapeHtml(card.id)}">${locale === "en" ? "Conjugations" : "查变位"}</button>` : "";
}
function feedback(card, showWord = true, locale = state.meaningLocale) {
  const metadata = cardMetadata(card, locale);
  const english = locale === "en";
  const zh = text => `<span lang="zh-CN">${escapeHtml(text)}</span>`;
  const en = text => `<span lang="en">${escapeHtml(text)}</span>`;
  const meanings = card.quickAdd
    ? (english && verifiedEnglish(card.en) ? [en(card.en)] : [card.zh && zh(card.zh), verifiedEnglish(card.en) && en(card.en)].filter(Boolean))
    : english ? [en(learningMeaning(card, "en") || "English meaning not yet available.")] : [zh(card.zh), en(card.en)];
  const translations = card.quickAdd
    ? (english && verifiedEnglish(card.exampleEn) ? [en(card.exampleEn)] : [card.exampleZh && zh(card.exampleZh), verifiedEnglish(card.exampleEn) && en(card.exampleEn)].filter(Boolean))
    : english ? [en(verifiedEnglish(card.exampleEn) || "English example translation not yet available.")] : [zh(card.exampleZh), en(card.exampleEn)];
  const note = card.quickAdd ? card.note : english ? verifiedEnglish(card.noteEn || card.note) : card.note;
  const example = fullSentence(card);
  return `${showWord ? `<div class="flex"><p class="word" lang="${card.language}">${escapeHtml(card.term)}</p>${wordAudioButton(card)}</div>` : ""}
    ${metadata ? `<small class="word-meta"${independentA1GenderAttr(card)}>${escapeHtml(metadata)}</small>` : ""}
    <p class="card-meaning">${meanings.join(" · ")}</p>
    ${card.quickAdd && !example && !translations.length ? "" : `<div class="example">${!card.quickAdd || example ? `<div class="flex example-original"><p lang="${card.language}">${escapeHtml(example)}</p><button type="button" class="example-play" data-sentence="${escapeHtml(card.frDictionaryTarget ?? card.id)}" aria-label="${english ? "Play example" : "播放例句"}"></button></div>` : ""}
    ${translations.map(text => `<p class="muted example-translation">${text}</p>`).join("")}</div>`}
    ${note ? `<p class="muted">${escapeHtml(note)}</p>` : ""}${showWord ? conjugationPreviewLink(card, locale) : ""}${vocabularyAttribution(card, locale)}`;
}

function levelOptions(language) {
  return courseLevels[language].map(level =>
    `<option ${level === state.levels[language] ? "selected" : ""}>${level}</option>`).join("");
}

const welcomeKey = "mots-moka-welcome-v1";
let welcomeComplete = false;
try { welcomeComplete = localStorage.getItem(welcomeKey) === "1"; } catch {}

function renderWelcome() {
  navigation.hidden = true;
  view.innerHTML = `<section class="card welcome-card" aria-labelledby="welcome-title">
    <img class="welcome-mascot" src="assets/moka-mascot.png" alt="">
    <h1 id="welcome-title" tabindex="-1"><span lang="zh-CN">欢迎来到 Mots &amp; Moka</span>
      <span class="welcome-en" lang="en">Welcome to Mots &amp; Moka</span></h1>
    <div class="welcome-copy">
      <p lang="zh-CN">挑一门想学的语言，每天翻几张词卡、听听发音就好。剩下的复习交给我们，快忘了会提醒你。</p>
      <p lang="en">Just grab a language and flip a few cards a day. Every word comes with audio and an example, and we'll nudge you right before it slips away.</p>
    </div>
    <fieldset class="welcome-language">
      <legend><span lang="zh-CN">选择界面语言</span><span aria-hidden="true"> · </span><span lang="en">Choose your interface language</span></legend>
      <div class="welcome-actions">
        <button type="button" class="primary" data-welcome-locale="zh" lang="zh-CN">中文</button>
        <button type="button" class="primary" data-welcome-locale="en" lang="en">English</button>
      </div>
    </fieldset>
  </section>`;
}

function renderPlan() {
  const firstVisit = !state.setupComplete;
  navigation.hidden = true;
  view.innerHTML = `<section class="card hero plan">
    <h1 id="study-plan-title" tabindex="-1">${firstVisit ? "制定你的学习计划" : "学习设置"}</h1>
    <form id="learning-plan">
      <label class="field">学习语言
        <select name="language" required>${Object.entries(languages).map(([id, name]) =>
          `<option value="${id}" ${id === state.language ? "selected" : ""}>${id === "de" ? "德语（Deutsch）" : name}</option>`).join("")}</select>
      </label>
      <label class="field">目前的等级
        <select name="level" required>${levelOptions(state.language)}</select>
      </label>
      <label class="field">每天学几个新词
        <input type="number" name="dailyGoal" min="1" step="1" required value="${state.dailyGoal}">
      </label>
      <p class="muted" id="plan-message" role="status"></p>
      <button class="primary wide">${firstVisit ? "开始学习" : "保存设置"}</button>
      ${firstVisit ? "" : '<button type="button" class="wide" data-plan="cancel">取消</button>'}
    </form>
  </section>`;
}

// New personal cards keep the existing custom record shape and never invent a field.
function quickAddForm() {
  const field = (name, zh, en, length = 300, extra = "") => `<label class="field">${uiText(zh, en)}<input name="${name}" maxlength="${length}" ${extra}></label>`;
  return `<details class="card quick-add"><summary>${uiText("添加表达", "Add a word or phrase")}</summary><form id="add-word">
    ${field("term", "词或表达（必填）", "Word or phrase (required)", 300, "required")}
    <p class="muted" id="custom-meaning-hint">${uiText("中文和英文释义填一个就可以。", "Add a meaning in Chinese, English, or both.")}</p>
    ${field("zh", "中文释义", "Chinese meaning", 300, 'lang="zh-CN" aria-describedby="custom-meaning-hint"')}
    ${field("en", "英文释义", "English meaning", 300, 'lang="en" aria-describedby="custom-meaning-hint"')}
    <details><summary>${uiText("更多信息（可选）", "More details (optional)")}</summary>
      ${field("example", "例句", "Example sentence", 300, 'aria-describedby="custom-example-hint"')}
      <p class="muted" id="custom-example-hint">${uiText("可直接填完整例句，或用 ___ 代替整个词条来做填空。", "Enter a full sentence, or replace the entire expression with ___ for a gap exercise.")}</p>
      ${field("exampleZh", "例句的中文翻译", "Chinese example translation")}
      ${field("exampleEn", "例句的英文翻译", "English example translation")}
      ${field("ipa", "音标（IPA）", "Pronunciation (IPA)", 160)}
      <label class="field">${uiText("词性", "Part of speech")}<select name="pos">
        <option value="">${uiText("不填写", "Not specified")}</option>${Object.entries(posLabels).map(([key, labels]) =>
          `<option value="${key}">${labels[MokaLocale.get() === "en" ? 1 : 0]}</option>`).join("")}</select></label>
      <label class="field">${uiText("性别", "Grammatical gender")}<select name="gender">
        <option value="">${uiText("不填写", "Not specified")}</option><option value="阳性">${uiText("阳性", "Masculine")}</option><option value="阴性">${uiText("阴性", "Feminine")}</option><option value="中性">${uiText("中性", "Neuter")}</option><option value="阴性或阳性">${uiText("阴性或阳性", "Masculine or feminine")}</option></select></label>
      ${field("note", "备注", "Note")}
    </details>
    <p class="muted" id="form-message" role="status"></p><button class="primary" type="submit">${uiText("保存到当前等级", "Save to current level")}</button>
  </form></details>`;
}

function quickAddExample(source, term) {
  if (!source) return { sentence: "" };
  const blankCount = (source.match(/___/gu) ?? []).length;
  const meaningfulContext = text => /[\p{L}\p{N}]/u.test(text);
  const literal = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = () => new RegExp(`(?<![\\p{L}\\p{M}\\p{N}'’])${literal}(?![\\p{L}\\p{M}\\p{N}'’])`, "giu");
  // A single deliberate blank stands for the exact saved expression, not a guessed form.
  if (blankCount === 1 && meaningfulContext(source.replace("___", ""))) {
    const example = source.replace("___", () => term);
    if ([...example.matchAll(matcher())].length !== 1) return { sentence: "", example };
    return { sentence: source, example, clozeAnswer: term };
  }
  if (blankCount) return null;
  const matches = [...source.matchAll(matcher())];
  if (matches.length === 1) {
    const {index, 0:clozeAnswer} = matches[0];
    const before = source.slice(0, index), after = source.slice(index + clozeAnswer.length);
    if (meaningfulContext(before + after)) return { sentence: before + "___" + after, example: source, clozeAnswer };
  }
  // An ordinary example is still useful to read/hear, even without a reliable gap.
  return { sentence: "", example: source };
}

function dictionaryCard(card, status) {
  const verbs = verbTables[card.language]?.verbs;
  const canLookUp = verbs && Object.hasOwn(verbs, normalizeVerb(card.term));
  return `<div class="card dictionary-card" id="word-${escapeHtml(card.id)}">
        <details ${returnWord === card.id ? "open" : ""}><summary><span lang="${card.language}"${independentA1GenderAttr(card)}>${escapeHtml(card.term)}</span>
        ${status ? `<small class="muted classroom-word-status">${status}</small>` : ""}</summary>${feedback(card, false)}
        ${canLookUp ? `<button type="button" class="wide" data-verb-card="${escapeHtml(card.id)}">查变位</button>` : ""}</details>
        <div class="dictionary-audio">${wordAudioButton(card)}</div>
      </div>`;
}

const englishVerbExamples = {
  "fr": {
    "aller": [
      "to go",
      "I’m going to the train station."
    ],
    "avoir": [
      "to have",
      "I have two brothers."
    ],
    "être": [
      "to be",
      "We’re at home."
    ],
    "faire": [
      "to do; to make",
      "I’m making coffee."
    ],
    "parler": [
      "to speak",
      "Do you speak French?"
    ],
    "finir": [
      "to finish",
      "I finish work at six."
    ],
    "prendre": [
      "to take",
      "We’re taking the train tomorrow."
    ],
    "venir": [
      "to come",
      "They’re coming this evening."
    ],
    "vouloir": [
      "to want",
      "I’d like a coffee."
    ],
    "pouvoir": [
      "can; to be able to",
      "You can come in."
    ],
    "devoir": [
      "to have to; to owe",
      "I have to leave now."
    ],
    "savoir": [
      "to know; to know how",
      "Can you swim?"
    ],
    "dire": [
      "to say; to tell",
      "She’s telling the truth."
    ],
    "voir": [
      "to see",
      "I can see the sea."
    ],
    "suivre": [
      "to follow",
      "I’m following the guide."
    ],
    "passer": [
      "to pass; to spend (time)",
      "We’re spending the day together.",
      "This table uses avoir for senses such as “to spend time.” When describing movement through a place, être is often used: je suis passé par la gare."
    ],
    "rentrer": [
      "to return; to go home",
      "I’m getting home late tonight.",
      "Use être for returning home. A transitive use generally takes avoir, as in j’ai rentré le vélo."
    ],
    "monter": [
      "to go up; to take up",
      "We’re going up to the third floor.",
      "The table shows intransitive use. With a direct object, avoir is common: j’ai monté les valises."
    ],
    "retourner": [
      "to go back; to turn over",
      "We’re going back to Lyon.",
      "The table shows the “go back” sense. Use avoir when turning something over: j’ai retourné la carte."
    ],
    "payer": [
      "to pay",
      "I’m paying by card.",
      "Some forms can also keep y, such as je paye and je payerai."
    ]
  },
  "it": {
    "andare": [
      "to go",
      "We’re going to the movies tonight."
    ],
    "avere": [
      "to have",
      "I have a question."
    ],
    "essere": [
      "to be",
      "We’re at home."
    ],
    "fare": [
      "to do; to make",
      "I’m making coffee."
    ],
    "parlare": [
      "to speak",
      "Do you speak Italian?"
    ],
    "finire": [
      "to finish",
      "I finish work at six."
    ],
    "prendere": [
      "to take",
      "We’re taking the train tomorrow."
    ],
    "venire": [
      "to come",
      "Are you coming with us?"
    ],
    "volere": [
      "to want",
      "I’d like a coffee."
    ],
    "potere": [
      "can; to be able to",
      "Can I come in?"
    ],
    "dovere": [
      "to have to; to owe",
      "I have to leave right away."
    ],
    "sapere": [
      "to know; to know how",
      "Can you swim?"
    ],
    "dire": [
      "to say; to tell",
      "He always tells the truth."
    ],
    "vedere": [
      "to see",
      "I can see the sea."
    ],
    "stare": [
      "to stay; to be in a state",
      "How are you?"
    ]
  }
};
const englishTenses = {
  it: ["Present", "Present perfect", "Imperfect", "Future", "Conditional", "Present subjunctive"],
  fr: ["Present", "Compound past", "Imperfect", "Future", "Conditional", "Present subjunctive"],
  de: ["Present", "Present perfect", "Simple past", "Future", "Subjunctive II", "Past perfect"]
};
function verbEnglishMeaning(language, lemma) {
  return englishVerbExamples[language]?.[lemma]?.[0] || builtIn.find(card => card.language === language &&
    normalizeVerb(card.lemma || card.term) === lemma && normalizedPos(card.pos) === "verb" &&
    learningMeaning(card, "en"))?.en || "English gloss not yet available.";
}
function verbEnglishExample(language, result) {
  const match = builtIn.find(card => card.language === language &&
    normalizeVerb(fullSentence(card)) === normalizeVerb(result.example) && verifiedEnglish(card.exampleEn));
  return englishVerbExamples[language]?.[result.lemma]?.[1] || match?.exampleEn || "English translation not yet available.";
}
// Keep the conjugation index's transient query, expanded list and scroll position.
function rememberVerbIndex() {
  if (returnWord || verbBackState || view.querySelector(".verb-result")) return;
  verbBackState = {
    query: verbQuery,
    input: view.querySelector("#verb-search input")?.value ?? verbQuery,
    expanded: Boolean(view.querySelector("[data-verb-index]")?.open),
    scrollY: window.scrollY
  };
}
function returnToVerbIndex() {
  const previous = verbBackState;
  if (!previous) return false;
  verbBackState = null;
  verbQuery = previous.query;
  renderVerbs();
  const field = view.querySelector("#verb-search input");
  if (field) field.value = previous.input;
  const index = view.querySelector("[data-verb-index]");
  if (index) index.open = previous.expanded;
  window.scrollTo(0, previous.scrollY);
  return true;
}
function openConjugationPreview(card, opener) {
  if (!conjugationPreviewAvailable(card) || card.language !== state.language) return;
  stopStudySounds();
  const dialog = document.createElement("dialog");
  dialog.className = "app-dialog verb-session-dialog";
  dialog.setAttribute("aria-label", uiText("动词变位", "Verb conjugations"));
  renderVerbs(dialog, card.term);
  view.append(dialog);
  dialog.addEventListener("close", () => {
    stopStudySounds();
    dialog.remove();
    if (opener.isConnected) opener.focus({preventScroll:true});
  }, {once:true});
  dialog.showModal();
  dialog.querySelector("[data-verb-preview-back]").focus({preventScroll:true});
}
function renderVerbs(container = view, query = verbQuery) {
  const preview = container !== view;
  const language = state.language;
  const searchExamples = { fr: "aller 或 vais", it: "andare 或 andiamo", de: "gehen 或 gegangen" };
  const results = findVerbs(language, query);
  container.innerHTML = `<button type="button" class="verb-back" ${preview ? "data-verb-preview-back" : verbBackState ? "data-verb-back" : 'data-page="words"'}>${uiText("返回", "Back")}</button>
  ${!results.length && !preview && !returnWord ? `<details class="card" data-verb-index><summary>查看已收录的 ${Object.keys(verbTables[language].verbs).length} 个动词</summary>
    <div class="verb-choices">${Object.keys(verbTables[language].verbs).map(lemma =>
      `<button type="button" lang="${language}" data-verb-lookup="${lemma}">${lemma}</button>`).join("")}</div></details>` : ""}
  ${query && !results.length && !preview && !returnWord ? '<p role="status">这次没有找到匹配。可以核对拼写或展开已收录的动词。</p>' : ""}
  ${!results.length && !preview && !returnWord ? `<section class="card hero verb-search-card">
    <h1>${languages[language]}动词变位</h1>
    <form id="verb-search">
      <label class="field">动词原形或变位<input type="search" name="verb" maxlength="80"
        placeholder="例如 ${searchExamples[language]}" value="${escapeHtml(verbQuery)}"></label>
      <button class="primary wide">查询</button>
    </form>
  </section>` : ""}
  ${results.map(result => `<section class="card verb-result">
    <h2 tabindex="-1"><span lang="${language}">${result.lemma}</span> <small>${MokaLocale.get() === "en" ? escapeHtml(verbEnglishMeaning(language, result.lemma)) : result.meaning}</small></h2>
    <p class="muted">过去分词 <span lang="${language}" class="${result.participleMatch ? "verb-match" : ""}">${escapeHtml(result.participle)}</span></p>
    <p class="example"><span lang="${language}">${result.example}</span><br><span class="muted">${MokaLocale.get() === "en" ? escapeHtml(verbEnglishExample(language, result)) : result.exampleZh}</span></p>
    ${(MokaLocale.get() === "en" ? englishVerbExamples[language]?.[result.lemma]?.[2] : result.note) ? `<p class="muted">${escapeHtml(MokaLocale.get() === "en" ? englishVerbExamples[language][result.lemma][2] : result.note)}</p>` : ""}
    ${result.tenses.map((tense, index) => {
      const matched = tense.rows.some(row => row.matches.length);
      return `<details class="verb-tense" ${matched || (result.exact && index === 0) ? "open" : ""}>
        <summary>${MokaLocale.get() === "en" ? (englishTenses[language]?.[index] || tense.label) : tense.label}</summary>
        <dl class="verb-forms" lang="${language}">${tense.rows.map(row => `<div class="verb-row">
          <dt>${row.person}</dt><dd>${row.forms.map(form => {
            const phrases = verbPhrases(row, form, language);
            const distinctPhrases = new Map(phrases.map(phrase => [normalizeVerb(phrase), phrase]));
            const spoken = escapeHtml([...distinctPhrases.values()].join(", "));
            return `<div class="verb-form ${row.matches.includes(form) ? "verb-match" : ""}">
              <span>${form}</span>
              <button type="button" data-verb-audio="${spoken}" aria-label="播放 ${spoken}">▶</button>
            </div>`;
          }).join("")}</dd>
        </div>`).join("")}</dl>
      </details>`;
    }).join("")}</section>`).join("")}`;
}

const nounArticles = {
  fr: /^(?:(?:le|la|les|un|une|des) |l')/,
  it: /^(?:(?:il|lo|la|i|gli|le|un|uno|una) |(?:l|un)')/,
  de: /^(?:der|die|das|ein|eine) /i,
  es: /^(?:el|la|los|las|un|una|unos|unas) /i,
};

// Intentionally small lists of audited spellings; never strip all diacritics or
// generate gender/number variants mechanically. The deck's stored answer stays unchanged.
const practiceFrenchOrthography = [
  ["abîmer", "abimer", "verb"], // Académie française A9A0066
  ["coûter", "couter", "verb"], // A9C4693
  ["paraître", "paraitre", "verb"], // A9P0487
  ["coût", "cout", "noun"], // A9C4688
  ["goût", "gout", "noun"], // A9G1111
  ["mûre", "mure", "noun"] // A9M3189
];
const practiceMinorAccent = {
  fr: new Map([["école","ecole"],["déjà","deja"],["hôtel","hotel"],
    ["hôpital","hopital"],["médecin","medecin"],["énergie","energie"],["déménager","demenager"]]),
  es: new Map([["árbol","arbol"],["canción","cancion"],["corazón","corazon"],["difícil","dificil"],
    ["fácil","facil"],["información","informacion"],["café","cafe"]]),
  it: new Map([["città","citta"],["caffè","caffe"],["qualità","qualita"],["università","universita"]])
};
const practiceOmissibleMarks = {
  fr: /[\u0300\u0301\u0302]/u,
  it: /[\u0300\u0301]/u,
  es: /\u0301/u
};
const practiceMeaningChanging = {
  fr: new Set(["a","ca","cote","cru","des","du","foret","jeune","la","mais","mur","ou","sur"]),
  it: new Set(["capacita","che","da","di","e","la","li","ne","pero","se","si","te","perche"]),
  es: new Set(["animo","aun","como","de","deposito","el","esta","este","habito","ingles","mas","medico",
    "mi","musica","papá","papa","practico","publico","que","quien","revolver","se","si","solo","te","telefono","termino","tu"])
};
const practiceRegularGenderExceptions = {
  fr: new Set(["vieux","mieux","deux"]),
  it: new Set(["avocado","incinto","incinta","macho","rosa","viola","fucsia"]),
  es: new Set(["macho","hembra","modelo","monstruo","rosa"])
};
const practiceSurfaceIndex = new Map();

function practiceIndexedCollision(card, surface) {
  const { language } = card;
  if (!practiceSurfaceIndex.has(language)) {
    const index = new Map();
    for (const candidate of typeof builtIn === "undefined" ? [] : builtIn) {
      if (candidate.language !== language) continue;
      for (const raw of [candidate.term, candidate.lemma, candidate.clozeAnswer]) {
        if (typeof raw !== "string" || !raw.trim()) continue;
        const key = normalizeVerb(raw);
        for (const form of new Set([key, key.replace(nounArticles[language] ?? /(?!) /u, "")])) {
          if (!index.has(form)) index.set(form, new Set());
          index.get(form).add(candidate);
        }
      }
    }
    practiceSurfaceIndex.set(language, index);
  }
  return [...practiceSurfaceIndex.get(language).get(surface) ?? []].some(other =>
    other !== card && (!card.id || other.id !== card.id) &&
    // An editorial duplicate of the same sense is not a competing word form.
    !(other.lemma && card.lemma && normalizeVerb(other.lemma) === normalizeVerb(card.lemma) &&
      normalizedPos(other.pos) === normalizedPos(card.pos) &&
      ((other.zh && other.zh === card.zh) || (other.en && other.en === card.en))));
}

function practiceMissingAccent(card, part, expected, answer) {
  if (practiceMinorAccent[card.language]?.get(expected) === answer) return !practiceIndexedCollision(card, answer);
  const mark = practiceOmissibleMarks[card.language];
  const allowedPart = ["noun","adjective","adverb","proper"].includes(part);
  if (!mark || !allowedPart || !/^\p{L}{4,}$/u.test(expected) || !/^\p{L}{4,}$/u.test(answer) ||
      practiceMeaningChanging[card.language]?.has(answer) || practiceIndexedCollision(card, answer)) return false;
  const original = expected.normalize("NFD");
  for (let i = 1; i < original.length; i++) {
    if (mark.test(original[i]) && /[aeiou]/u.test(original[i - 1]) &&
        (original.slice(0, i) + original.slice(i + 1)).normalize("NFC") === answer) return true;
  }
  return false;
}

// A small, regular subset only: OQLF (French feminine formation), RAE
// (adjectives in -o), and Treccani (genere e numero degli aggettivi).
function practiceRegularFeminine(card, part, expected, answer) {
  const {language, gender, number} = card;
  if (part !== "adjective" || gender || (number && !["sg","singular"].includes(number)) ||
      !/^\p{L}{4,}$/u.test(expected) || practiceRegularGenderExceptions[language]?.has(expected)) return "";
  const form = language === "fr" ? (/é$/u.test(expected) ? expected + "e" : expected.replace(/eux$/u, "euse"))
    : ["it","es"].includes(language) ? expected.replace(/o$/u, "a") : expected;
  return form !== expected && form === answer && !practiceIndexedCollision(card, answer) ? "feminine" : "";
}
const practiceArticleSensitive = {
  fr: new Set(["tour","livre","poste","manche","voile","mémoire","moule","vase","mode","physique"]),
  it: new Set(["fine","fronte","capitale","radio","eco"]),
  es: new Set(["capital","cura","orden","cometa","corte","frente","papa","pendiente","margen"]),
  de: new Set(["See","Band","Leiter","Kiefer","Gehalt","Steuer","Mark","Tor","Schild","Mangel","Tau"])
};

function practiceFrenchVariant(expected, answer, part, card) {
  const lemma = normalizeVerb(card.lemma || card.term || "");
  // A feminine answer is valid for this adjective only if no form was requested.
  // "mur" is another lemma, and a plural is not a citation-form answer.
  if (part === "adjective" && !card.gender && !card.number && lemma === "mûr" && expected === "mûr") {
    return answer === "mûre" ? "feminine" : answer === "mure" ? "feminine-reform" : "";
  }
  return practiceFrenchOrthography.some(([standard, revised, pos]) => part === pos &&
    [standard, revised].includes(lemma) &&
    ((expected === standard && answer === revised) || (expected === revised && answer === standard))) ? "reform" : "";
}

function practiceSpellingVerdict(card, solution, response, contextual = false) {
  const correct = { kind: "correct" }, wrong = { kind: "wrong" };
  if (!card || typeof solution !== "string" || typeof response !== "string") return wrong;
  const { language } = card;
  const normalize = language !== "de" ? normalizeVerb :
    text => text.normalize("NFC").trim().replace(/\s+/g, " ");
  const expected = normalize(solution), answer = normalize(response);
  if (!expected || !answer) return wrong;
  if (answer === expected) return correct;
  // A typed gap requests a particular form. No article, accent or alternate
  // form leniency here. Multiple-choice and every other study feature are separate.
  if (contextual) return wrong;
  const part = normalizedPos(card.pos);
  const knownGender = card.gender || nounGenders[language]?.[card.term];
  const noun = part === "noun" || (!card.pos && Boolean(knownGender));
  const split = (text, userInput = false) => {
    const articles = userInput && language === "de"
      ? /^(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines) /i
      : nounArticles[language];
    const article = noun && articles ? text.match(articles)?.[0] ?? "" : "";
    return { article: article.trim().toLowerCase(), head: text.slice(article.length) };
  };
  const expectedParts = split(expected);
  // Only ignore an extra final full stop, never an internal separator, apostrophe,
  // hyphen, multiple stops, or a missing mark in an official answer.
  const finalStop = /\p{L}\.$/u.test(answer);
  const typed = split(finalStop ? answer.slice(0, -1) : answer, true);
  if (!typed.head || !expectedParts.head) return wrong;
  const same = typed.head === expectedParts.head;
  const variant = same ? "" : (language === "fr" && practiceFrenchVariant(expectedParts.head, typed.head, part, card)) ||
    practiceRegularFeminine(card, part, expectedParts.head, typed.head);
  const accent = !same && !variant && practiceMissingAccent(card, part, expectedParts.head, typed.head);
  if (!same && !variant && !accent) return wrong;
  let article = false;
  if (typed.article && typed.article !== expectedParts.article) {
    // Don't infer a correct article where the reference doesn't show one, and
    // don't forgive changes known to flip the meaning of the noun.
    if (!expectedParts.article || practiceArticleSensitive[language]?.has(expectedParts.head)) return wrong;
    article = true;
  }
  // German case remains significant, including the article if explicitly written.
  if (language === "de" && noun && typed.article && !article &&
      !answer.startsWith(expectedParts.article + " ")) return wrong;
  const gender = knownGender || ({
    fr: { le:"阳性", la:"阴性", un:"阳性", une:"阴性" },
    it: { il:"阳性", lo:"阳性", la:"阴性", i:"阳性", gli:"阳性", le:"阴性", un:"阳性", uno:"阳性", una:"阴性" },
    es: { el:"阳性", la:"阴性", los:"阳性", las:"阴性", un:"阳性", una:"阴性" },
    de: { der:"阳性", das:"中性", ...(["sg", "singular"].includes(card.number) ? { die:"阴性" } : {}) }
  }[language]?.[expectedParts.article] ?? "");
  return { kind: article || accent || finalStop ? "near" : "correct", variant, article, accent, finalStop, gender };
}

function trainingAnswerVerdict() {
  if (!session.spelling) return { kind: session.answer === session.solution ? "correct" : "wrong" };
  return practiceSpellingVerdict(session.queue[0], session.solution, session.answer, session.cloze);
}

function correctTrainingAnswer() {
  return trainingAnswerVerdict().kind !== "wrong";
}

function practiceSpellingFeedback(card, result) {
  if (!session.spelling || !result || result.kind === "wrong") return "";
  const hints = [];
  if (result.article) {
    const genders = {
      阳性: uiText("阳性", "masculine"), 阴性: uiText("阴性", "feminine"), 中性: uiText("中性", "neuter"),
      阴性或阳性: uiText("阴性或阳性", "masculine or feminine")
    };
    const gender = genders[result.gender];
    hints.push(uiText("词写对了，注意本卡的冠词", "The noun is right. Note the article on this card") +
      (gender ? ` (${gender})` : "") + ":");
  }
  if (result.accent) hints.push(uiText("记得加上重音符号。", "Remember the accent mark."));
  if (result.finalStop) hints.push(uiText("词条末尾不需要句号。", "The word or phrase doesn’t need a final period."));
  if (result.variant === "feminine" || result.variant === "feminine-reform") {
    hints.push(uiText("这是该形容词可用的阴性形式。", "That’s a valid feminine form of this adjective."));
  }
  if (result.variant === "reform" || result.variant === "feminine-reform") {
    hints.push(uiText("1990 年法语正字法也认可这种写法。", "This spelling is also accepted under the 1990 French spelling reform."));
  }
  return hints.length ? `<p class="practice-spelling-note">${hints.join(" ")}${result.kind === "near"
    ? ` <strong lang="${card.language}">${escapeHtml(session.solution)}</strong>` : ""}</p>` : "";
}

function renderSpelling(card, answered) {
  if (answered) return `<p>你的答案 <strong lang="${card.language}">${escapeHtml(session.answer)}</strong></p>`;
  return `<form id="spelling-answer">
    <label class="field">${session.cloze ? "填写空格中的词或表达" : `写出${languages[card.language]}词或表达（名词可省略冠词）`}
      <input type="text" name="spelling" lang="${card.language}" required maxlength="300"
        autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
    </label>
    <div class="spelling-keys" aria-label="重音与特殊字符">
      ${spellingKeys[card.language].split(" ").map(key => `<button type="button" data-spelling-key="${key}">${key}</button>`).join("")}
    </div>
    <p class="muted" role="status" id="spelling-message"></p>
    <button type="submit" class="primary wide">提交答案</button>
  </form>`;
}

function levelButtons() {
  const language = state.language;
  const available = new Set([...builtIn, ...state.custom].filter(card => card.language === language && canStudy(card)).map(card => card.level));
  const active = state.levels[language];
  return `<div class="level-picker" role="group" aria-label="学习等级">${courseLevels[language]
    .filter(level => level === active || available.has(level))
    .map(level => `<button type="button" data-level="${level}" aria-pressed="${level === active}">${level}${level === active ? '<span aria-hidden="true"> ★</span>' : ""}</button>`).join("")}</div>`;
}

function sessionProgress(done, total) {
  const percent = 100 * done / total;
  return `<div class="session-progress">
    <button type="button" class="exit-session" data-page="${page}" aria-label="结束本轮">×</button>
    <div class="progress-center"><p>${Math.floor(percent)}%</p>
      <div class="progress-track" style="--progress:${percent}%">
        <progress max="${total}" value="${done}" aria-label="本轮已完成的词卡"></progress>
        <img src="assets/moka-mascot.png" alt="" class="progress-sticker">
      </div>
    </div>
  </div>`;
}

languageSelect.innerHTML = Object.entries(languageSwitchLabels).map(([id, label]) =>
  `<option value="${id}">${label}</option>`).join("");

function dailyWord(selected, date = new Date()) {
  const language = state.language;
  const titles = {fr:"Le mot du jour", it:"La parola del giorno", de:"Wort des Tages", es:"La palabra del día"};
  const useReviewedB1 = independentFrenchB1Enabled && language === "fr" && state.levels.fr === "B1";
  const pool = selected.filter(card => (!useReviewedB1 || card.independentB1R2) && !card.custom && card.term && card.zh && learningMeaning(card,"en")
    && (card.example || card.sentence) && card.exampleZh && verifiedEnglish(card.exampleEn));
  if (!pool.length) return "";
  const concise = pool.filter(card => card.term.length <= 24 && fullSentence(card).length <= 100 && card.ipa);
  const words = concise.length >= 7 ? concise : pool;
  const day = Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()) / 86400000;
  const card = words[day % words.length];
  const locale = MokaLocale.get();
  const translation = locale === "en" ? card.exampleEn : card.exampleZh;
  return `<section class="card daily-word">
    <h2 class="daily-heading" lang="${language}">${titles[language]}</h2>
    <div class="daily-entry">
      <div class="daily-term"><strong lang="${language}">${escapeHtml(card.term)}</strong>
        <small>${escapeHtml(cardMetadata(card, locale) || "")}</small></div>
      ${wordAudioButton(card)}
    </div>
    <p>${locale === "zh" ? `<span lang="zh-CN">${escapeHtml(card.zh)}</span> · ` : ""}<span lang="en">${escapeHtml(learningMeaning(card,"en"))}</span></p>
    <blockquote><div lang="${language}">${escapeHtml(fullSentence(card))}</div>
      <div class="muted">${escapeHtml(translation)}</div></blockquote>
  </section>`;
}

const quickLocales = document.querySelectorAll("[data-quick]");
function renderMigrationNotice(current = window.location) {
  const notice = document.querySelector("#migration-notice");
  if (!notice) return;
  // Keep the old site usable, and never advertise migration on the new domain.
  const legacy = current.origin === "https://lucrab816.github.io" &&
    ["/motsandmoka/", "/motsandmoka/index.html"].includes(current.pathname);
  notice.hidden = !legacy;
  if (!legacy) return;
  notice.lang = MokaLocale.get() === "en" ? "en" : "zh-CN";
  notice.querySelector("p").textContent = uiText(
    "我们搬家啦！旧站仍可学习。请先在这里登录并同步学习记录，再用同一账号登录新站。",
    "We've moved! You can still study here. Sign in and sync your progress here first, then sign in on the new site with the same account.");
  notice.querySelector("a").textContent = uiText("前往新站 ↗", "Visit the new site ↗");
}
function render() {
  renderMigrationNotice();
  for (const button of quickLocales) button.setAttribute("aria-pressed", String(button.dataset.quick === MokaLocale.get()));
  try { renderApp(); }
  finally { MokaLocale.refresh(view); MokaLocale.refresh(navigation); }
}

// Render closed vocabulary sections only when disclosed; keep back-to-card navigation eager.
let dictionaryDeferredLists = null;
view.addEventListener("toggle", event => {
  const section = event.target;
  const key = section.dataset?.dictionaryList;
  if (!key || !section.open || !view.contains(section) || !dictionaryDeferredLists?.[key]) return;
  const renderCards = dictionaryDeferredLists[key];
  delete dictionaryDeferredLists[key];
  section.insertAdjacentHTML("beforeend", renderCards());
  MokaLocale.refresh(section);
}, true);

function renderApp() {
  dictionaryDeferredLists = null;
  classroomNumbers.stop();
  if (page !== "classroom" || editingPlan || checkingAccount || !state.setupComplete) classroom.stopDialogue();
  const inSession = Boolean(learningOpen || session?.queue.length);
  document.body.classList.toggle("in-session", inSession);
  languageButton.hidden = checkingAccount || !state.setupComplete || editingPlan || inSession;
  languageSelect.value = state.language;
  currentLanguage.textContent = languageSwitchLabels[state.language];
  if (checkingAccount || (!state.setupComplete && accountPlanStatus)) {
    navigation.hidden = true;
    const message = checkingAccount ? "正在恢复登录状态…" : accountPlanStatus;
    view.innerHTML = `<p class="muted" role="status">${escapeHtml(message)}</p>`;
    return;
  }
  if (!state.setupComplete && !welcomeComplete && !Object.keys(state.history).length) {
    renderWelcome();
    return;
  }
  if (!state.setupComplete || editingPlan) {
    renderPlan();
    return;
  }

  const { due, pendingConsolidation, fresh, selected, learned, hasStudyCards, goalReached, deferred, reviewedToday, extraAvailable, parkedHistory, languageCards } = selections();
  const resumeReview = hasReviewCheckpoint();
  const regularReviewOpen = resumeReview || due.length > 0 || pendingConsolidation.length > 0;
  const canReplayReview = !regularReviewOpen && reviewedToday.length > 0;
  const regularReviewLabel = resumeReview ? uiText("继续复习", "Resume review") : uiText("开始复习", "Start review");
  const replayReviewLabel = uiText("重新复习", "Review again");
  navigation.hidden = inSession;
  const section = page === "classroom" ? "training" : page;
  navigation.innerHTML = Object.entries(menu).map(([key, label]) =>
    `<button data-page="${key}" ${key === section ? 'aria-current="page"' : ""}><span aria-hidden="true">${menuIcons[key]}</span>${label}</button>`).join("");

  if (learningOpen && activeLearningUnit()) {
    renderLearningUnit(localizedLearningUnit());
  } else if (session) {
    const card = session.queue[0];
    if (!card) {
      const remaining = trainingCandidates(learned, session.roundIds).length;
      const hint = remaining === 0 ? '<p class="muted">没有不重复的已学词卡了。</p>' :
        remaining < trainingRoundSize ? `<p class="muted">下一轮有 ${remaining} 张不重复词卡。</p>` : "";
      view.innerHTML = `<section class="card hero"><h1 class="training-result-title" tabindex="-1">本轮完成</h1>
        <p>练完 ${session.completed} 张卡，${session.wrong.size} 张答错后重练。</p>${session.skipped ? `<p class="muted">${uiText(`另有 ${session.skipped} 张未计分。`, `${session.skipped} cards were not scored.`)}</p>` : ""}${hint}
        <button type="button" class="primary wide" data-start="training-next" ${remaining ? "" : "disabled"}>继续训练</button>
        <button type="button" class="wide" data-page="training">返回训练首页</button>
      </section>`;
    } else if (session.unavailable) {
      view.innerHTML = `<section class="card learning-card unit-card">
        ${sessionProgress(session.completed + session.skipped, session.total)}
        <p role="status">${uiText("没有可用的唯一答案题型，这张卡不计分。", "No unambiguous question was available. This card is not scored.")}</p>
        ${feedback(card)}
        <button type="button" class="primary wide" data-training-skip>${uiText("继续", "Continue")}</button>
      </section>`;
    } else {
      const answered = session.answer !== null;
      const verdict = answered ? trainingAnswerVerdict() : null;
      const correct = answered && verdict.kind !== "wrong";
      const near = verdict?.kind === "near";
      const cue = session.cloze && !session.spelling && !card.quickAdd && frenchTextCue(card, state.meaningLocale);
      const wordMeaning = session.mode === "wordMeaning";
      const meaningChoice = wordMeaning || session.listening;
      view.innerHTML = `<section class="card learning-card unit-card">
        ${sessionProgress(session.completed + session.skipped + Number(correct), session.total)}
        <h1 class="unit-heading">${cue ? cue.title : session.spelling ? (session.cloze ? "按例句填空" : "看中文默写") : session.listening ? "听音选词义" : session.recall ? uiText("看释义选词", "Choose the word") : wordMeaning ? uiText("看单词选释义", "Choose the meaning") : session.mode === "pictureWord" ? "看图选词" : "选出合适的表达"}</h1>
        ${cue ? cue.html : session.listening ? `<div class="play-prompt"><button type="button" class="play-button" data-say="${escapeHtml(card.id)}" aria-label="播放单词发音"><span aria-hidden="true">▶</span></button></div>` : session.recall || (session.spelling && !session.cloze) ? `<p class="prompt" lang="${quizMeaningLanguage(card, MokaLocale.get())}">${escapeHtml(learningMeaning(card, MokaLocale.get()))}</p>` : wordMeaning ? `<p class="prompt" lang="${card.language}">${escapeHtml(card.term)}</p>` : session.mode === "pictureWord" ? `<div class="picture" role="img" aria-label="${escapeHtml(learningMeaning(card, MokaLocale.get()))}">${card.picture}</div>` : `<p class="prompt" lang="${card.language}">${escapeHtml(card.sentence)}</p>`}
        ${session.targetHint && !answered ? `<p class="muted">请使用本卡的目标表达。首字母提示 <strong lang="de">${escapeHtml(session.targetHint)}</strong></p>` : ""}
        ${session.spelling ? renderSpelling(card, answered) : `<div class="choices">${session.options.map(option => {
          const highlight = answered && (option === session.solution ? "correct" : option === session.answer ? "incorrect" : "");
          return `<button lang="${meaningChoice ? quizMeaningLanguage(card, MokaLocale.get()) : card.language}" data-option="${escapeHtml(option)}" class="${highlight || ""}" ${answered ? "disabled" : ""}>${escapeHtml(option)}</button>`;
        }).join("")}</div>`}
        ${answered ? `<div class="training-answer" aria-live="polite"><h2 class="answer-result ${near ? "answer-near" : correct ? "answer-success" : "answer-error"}">${near ? uiText("基本正确", "Almost right") : correct ? "✓ 答对了" : session.targetHint ? "稍后再练本卡的目标表达" : "稍后再练这张卡"}</h2>${practiceSpellingFeedback(card, verdict)}${feedback(card)}</div><button class="primary wide" data-next>继续</button>` : ""}
        </section>`;
    }
  } else if (page === "verbs" && verbTables[state.language]) {
    renderVerbs();
  } else if (page === "words" || page === "verbs") {
    const lessonCards = state.language === "fr" ? frenchLessonCards : classroomVocabularyCards;
    const unlearned = selected.filter(card => !state.history[card.id] && !frLegacyDictionary.suppressFresh(card.id,state));
    // Preserve the active deck and progress counts; merge learned historical
    // IDs into the same dictionary order and mark them at card level only.
    const visibleLearnedIds = new Set(learned.map(card => card.id));
    if (state.language === "it") {
      for (const card of languageCards) {
        if (card.level === state.levels.it && italianG1Archive.has(card.id) && state.history[card.id])
          visibleLearnedIds.add(card.id);
      }
    }
    const visibleLearned = [...new Map(languageCards.filter(card => visibleLearnedIds.has(card.id))
      .map(card => [card.id, frLegacyDictionary.project(card,state)])).values()].sort((a, b) => Number(Boolean(b.source)) - Number(Boolean(a.source)));
    visibleLearned.push(...frLegacyDictionary.gradeAliases(state));
    const reviewedFrenchA2 = independentFrenchA2Enabled && state.language === "fr" && state.levels.fr === "A2";
    const showUnlearned = unlearned.some(card => card.id === returnWord);
    const showLessonCards = Boolean(returnWord && lessonCards.some(card => card.id === returnWord));
    const renderUnlearned = () => unlearned.length ? unlearned.map(card => dictionaryCard(card)).join("")
      : '<p class="muted">这个等级没有未学过的词卡。</p>';
    const renderLessonCards = () => lessonCards.length
      ? lessonCards.map(card => dictionaryCard(card, state.history[card.id] ? "已学" : "未学")).join("")
      : '<p class="muted">补充词卡待审校后导入。</p>';
    dictionaryDeferredLists = { ...(showLessonCards ? {} : { lessons: renderLessonCards }),
      ...(showUnlearned ? {} : { unlearned: renderUnlearned }) };
    view.innerHTML = `<h1 class="dictionary-title">词库</h1><p class="muted dictionary-meta">${languages[state.language]} · ${state.levels[state.language]} · ${reviewedFrenchA2 ? independentFrenchA2V03.length : selected.length} 张卡</p>
      ${verbTables[state.language] ? '<button type="button" class="card verb-entry" data-page="verbs">查询动词变位 <span aria-hidden="true">→</span></button>' : ""}
      <section aria-label="已学过的词">
        <h2>已学过 · ${visibleLearned.length} 张</h2>
        ${visibleLearned.length ? visibleLearned.map(card => dictionaryCard(card,
          italianG1Archive.has(card.id) ? uiText("旧版词卡", "Legacy card") : card.frDictionaryTarget && card.level !== state.levels.fr ? uiText("已学 · "+card.level,"Learned · "+card.level) : undefined)).join("") : '<p class="muted">学完的词会出现在这里。</p>'}
      </section>
      <details class="card" data-dictionary-list="unlearned" ${showUnlearned ? "open" : ""}><summary>未学过 · ${unlearned.length} 张</summary>
        ${showUnlearned ? renderUnlearned() : ""}
      </details>
      ${parkedHistory.length ? `<details class="card"><summary>${uiText("暂缓词卡（保留记录）", "Paused cards (progress retained)")}</summary>
        <ul>${parkedHistory.map(card => `<li lang="fr" id="word-${escapeHtml(card.id)}">${escapeHtml(card.term || uiText("已归档词卡", "Archived card"))}</li>`).join("")}</ul></details>` : ""}
      ${["it","fr"].includes(state.language) ? `<details class="card" data-dictionary-list="lessons" ${showLessonCards ? "open" : ""}><summary>课堂词汇 · ${lessonCards.length} 张</summary>
        ${showLessonCards ? renderLessonCards() : ""}</details>` : ""}
      ${state.language === "fr" && state.levels.fr === "A2" && !independentFrenchA2Enabled ? `<details class="card"><summary>FLELex A2 原始词表（${flelexA2.length} 个词形）</summary><p>来源：François 等（2014），Pintard 与 François（2020），FLELex / Beacco，CC BY-NC-SA 4.0。已补齐释义和例句的词可用于学习。</p><p lang="fr">${flelexA2.map(escapeHtml).join(" · ")}</p></details>` : ""}
      ${quickAddForm()}
      ${dictionaryVocabularyAttribution()}`;
  } else if (page === "review") {
    view.innerHTML = `<h1 class="review-title">复习</h1>
      <div class="counts overview-counts"><div><strong>${pendingConsolidation.length}</strong>今日待巩固 <span aria-hidden="true">🌱</span></div><div><strong>${due.length}</strong>到期旧词 <span aria-hidden="true">⏰</span></div></div>
      ${regularReviewOpen ? `<button type="button" class="wide review-action" data-study="review">${regularReviewLabel}</button>`
        : canReplayReview ? `<button type="button" class="wide review-action" data-study="replay">${replayReviewLabel}</button>` : ""}`;
  } else if (page === "training") {
    view.innerHTML = `<h1 class="review-title">训练中心</h1>
      <section class="card hero training-card">
        <h2>单词答题训练</h2>
        ${learned.length ? `<p class="muted">已学词卡 ${learned.length} 张</p>`
          : '<p class="muted">学过一张卡后，就可以开始训练。</p>'}
        <button type="button" class="primary wide" data-start="training" ${learned.length ? "" : "disabled"}>开始训练</button>

      </section>
      ${classroom.trainingCard(state.language)}`;
  } else if (page === "classroom") {
    view.innerHTML = classroom.renderPage(state.language);
  } else {
    const days = checkIn.observe().size;
    const resume = (activeLearningUnit() && activeLearningUnit().phase !== "complete") ||
      (!activeLearningUnit() && hasGermanG1V13Checkpoint(false));
    const postGoal = !resume && goalReached && !regularReviewOpen;
    const startLearningLabel = uiText("开始学习", "Start learning");
    const [action, label] = resume || fresh.length
      ? ['data-study="new"', resume ? uiText("继续学习", "Resume") : startLearningLabel]
      : regularReviewOpen ? ['data-study="review"', regularReviewLabel]
      : deferred.length ? ['data-study="strengthen"', uiText("加强练习", "Practice")]
      : learned.length ? ['data-page="training"', uiText("开始练习", "Practice")]
      : ['data-page="words"', uiText("查看词库", "Vocabulary")];
    view.innerHTML = `${levelButtons()}
      <section class="card hero today-hero">
        <div><h1>今日学习计划</h1><p class="muted">本级已学 ${learned.length} 张</p>
          <p class="muted">${uiText(`你已学习 ${days} 天`, `You’ve studied ${days} ${days === 1 ? "day" : "days"}`)}</p>
          ${postGoal ? `<div class="today-followups">
            <span class="hero-start followup-sizer" aria-hidden="true"><span>▶</span>${startLearningLabel}</span>
            <button type="button" class="primary hero-start" data-study="extra" ${extraAvailable.length ? "" : "disabled"}><span aria-hidden="true">▶</span>${uiText("继续学习", "Keep learning")}</button>
            ${canReplayReview ? `<button type="button" class="primary hero-start" data-study="replay"><span aria-hidden="true">↻</span>${replayReviewLabel}</button>` : ""}
          </div>` : `<button type="button" class="primary hero-start" ${action}><span aria-hidden="true">▶</span>${label}</button>`}
        </div>
        <img src="assets/moka-mascot.png" alt="" width="480" height="480">
      </section>
      <div class="counts overview-counts"><div><strong>${fresh.length}</strong>今日新词剩余 <span aria-hidden="true">🌱</span></div><div><strong>${due.length + pendingConsolidation.length}</strong>待复习 <span aria-hidden="true">⏰</span></div></div>
      ${resume || fresh.length ? "" : goalReached ? '<p>今天的新词目标已达成。</p>'
        : hasStudyCards && !deferred.length ? '<p>这个等级的新词已学完。</p>'
        : !hasStudyCards ? '<p>这个等级暂时没有可学词卡。</p>' : ""}
      ${deferred.length && (!activeLearningUnit() || activeLearningUnit().phase === "complete")
        ? `<button type="button" class="wide" data-study="strengthen">${unitText("strengthen")} · ${deferred.length}</button>` : ""}
      ${checkIn.week()}
      ${dailyWord(selected)}`;
  }
  if (storageError) view.insertAdjacentHTML("beforeend", '<p role="status">浏览器存储不可用，学习记录可能无法在关闭页面后保留。</p>');
}

view.addEventListener("change", event => {
  if (event.target.name !== "language" || event.target.form?.id !== "learning-plan") return;
  event.target.form.elements.level.innerHTML = levelOptions(event.target.value);
});

function selectCourse(language, level, dailyGoal = state.dailyGoal) {
  if (!courseLevels[language]?.includes(level)) return;
  pauseLearningUnit();
  state.language = language;
  state.levels[language] = level;
  state.dailyGoal = dailyGoal;
  state.setupComplete = true;
  state.planUpdatedAt = Date.now();
  editingPlan = false;
  verbQuery = "";
  returnWord = null;
  verbBackState = null;
  page = "today";
  session = null;

  stopStudySounds();
  save();
  render();
  window.scrollTo(0, 0);
}

languageSelect.addEventListener("change", () => {
  const language = languageSelect.value;
  selectCourse(language, state.levels[language]);
});

let activeSpeech;
let removeActiveSpeechTimer;
const studySpeechVolume = 0.75;
const studyVoiceByLocale = new Map();

// iOS WebKit can select different audio sessions for Web Audio and speech.
// This is an experimental compatibility pin, not a change to cue/voice gain.
function keepStudyPlaybackMode() {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (!ios) return;
  try {
    const audioSession = navigator.audioSession;
    if (audioSession && audioSession.type !== "playback") audioSession.type = "playback";
  } catch { /* Leave unsupported audio session implementations untouched. */ }
}

function cancelStudySpeech() {
  const synthesis = window.speechSynthesis;
  const wasActive = Boolean(activeSpeech || synthesis?.speaking || synthesis?.pending);
  const removeTimer = removeActiveSpeechTimer;
  removeActiveSpeechTimer = null;
  activeSpeech = null;
  removeTimer?.();
  if (wasActive) synthesis?.cancel();
}

function stopStudySounds() {
  cancelStudySpeech();
  stopFeedbackTone();
  classroom.stopDialogue();
}

function studyVoice(locale) {
  const language = locale.split("-")[0].toLowerCase();
  // Freeze the selection, including native-default fallback, for this page session.
  // Some devices populate the voice inventory only after the first utterance.
  if (studyVoiceByLocale.has(locale)) return studyVoiceByLocale.get(locale);
  const voices = (window.speechSynthesis.getVoices?.() ?? []).filter(voice =>
    voice.lang.toLowerCase().split(/[-_]/)[0] === language);
  const exact = voice => voice.lang.toLowerCase().replace(/_/g, "-") === locale.toLowerCase();
  const voice = (locale === "es-ES"
    ? voices.find(voice => exact(voice) && /^m[oó]nica$/iu.test(voice.name))
    : undefined) ?? voices.find(voice => exact(voice) && voice.localService)
    ?? voices.find(exact)
    ?? voices.find(voice => voice.localService)
    ?? voices[0];
  studyVoiceByLocale.set(locale, voice);
  return voice;
}

// Stress marks here are speech hints only; never change the displayed card or saved answers.
function cardSpeechText(card, text) {
  if (card.language !== "it" || normalizedPos(card.pos) !== "noun") return text;
  const stress = vowel => vowel === "A" ? "À" : "à";
  if (card.id === "it-kelly-3274" && card.term === "il portale" && card.lemma === "portale") {
    // Match a nominal phrase (e.g. il portale, Sul portale), not the imperative pòrtale.
    return text.replace(/(^|[^\p{L}\p{M}])((?:il|un|del|al|dal|nel|sul|col|quel|questo)\s+)(port)(a)(le)(?=$|[^\p{L}\p{M}])/giu,
      (_, before, article, stem, vowel, ending) => before + article + stem + stress(vowel) + ending);
  }
  if (card.id === "it-kelly-1172" && /^l['’]affare$/u.test(card.term) && card.lemma === "affare") {
    // Preserve the elided article and doubled f; guide just the stressed a.
    return text.replace(/(^|[^\p{L}\p{M}])(aff)(a)(re)(?=$|[^\p{L}\p{M}])/giu,
      (_, before, stem, vowel, ending) => before + stem + stress(vowel) + ending);
  }
  return text;
}

function speak(card, sentence, button) {
  if (!card || !button || frenchG2Unavailable(card)) return;
  const text = sentence ? fullSentence(card) : card.term;
  if (text) speakText(cardSpeechText(card, text), card.language, button, 0.9);
}

// Use the original answer cue first, then the original card speech,
// without overlapping them. An obsolete feedback button/account/locale
// must not speak after a navigation, rerender, or manual audio action.
function playAnswerFeedback(correct, card, sentence, audioButton) {
  stopStudySounds();
  const accountKey = activeStorageKey;
  const locale = MokaLocale.get();
  const language = state.language;
  playResultTone(correct, audioButton && card ? () => {
    if (document.hidden || accountKey !== activeStorageKey || locale !== MokaLocale.get() ||
        language !== state.language || !audioButton.isConnected || !view.contains(audioButton)) return;
    speak(card, sentence, audioButton);
  } : undefined);
}

function speakText(text, language, button, rate, callbacks = {}) {
  stopStudySounds();
  keepStudyPlaybackMode();
  view.querySelector(".speech-status")?.remove();
  const row = button.closest(".dictionary-card") || button.parentElement;
  let status;
  function showError(message) {
    if (!row.isConnected) return;
    status ??= document.createElement("p");
    status.className = "speech-status";
    status.setAttribute("role", "status");
    status.textContent = message;
    row.after(status);
  }
  function fail(message) {
    showError(message);
    callbacks.onFailure?.();
  }
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    fail("此浏览器无法朗读，请用 Safari 或 Chrome 打开。");
    return;
  }
  let speech;
  let timer;
  function timeout() {
    if (activeSpeech !== speech) return;
    cancelStudySpeech();
    fail("声音未启动或播放中断，请检查设备音量和系统语音后重试。");
  }
  function clearStatus() {
    clearTimeout(timer);
    status?.remove();
  }
  try {
    speech = new SpeechSynthesisUtterance(text);
    speech.lang = speechLocales[language];
    speech.rate = rate;
    speech.volume = studySpeechVolume;
    const voice = studyVoice(speech.lang);
    if (voice) speech.voice = voice;
    activeSpeech = speech;
    removeActiveSpeechTimer = clearStatus;
    timer = setTimeout(timeout, 3000);
    speech.onstart = () => {
      if (activeSpeech !== speech) return;
      clearStatus();
      if (callbacks.onFailure) timer = setTimeout(timeout, 12000);
    };
    speech.onend = () => {
      if (activeSpeech !== speech) return;
      clearStatus();
      activeSpeech = null;
      removeActiveSpeechTimer = null;
      callbacks.onPlayed?.();
    };
    speech.onerror = event => {
      if (activeSpeech !== speech) return;
      clearStatus();
      activeSpeech = null;
      removeActiveSpeechTimer = null;
      if (event.error !== "canceled" && event.error !== "interrupted") {
        fail("播放失败，请检查系统是否安装了对应语言的语音。");
      }
    };
    window.speechSynthesis.speak(speech);
  } catch {
    clearStatus();
    if (activeSpeech === speech) {
      activeSpeech = null;
      removeActiveSpeechTimer = null;
    }
    fail("播放失败，请检查系统是否安装了对应语言的语音。");
  }
}

function submitTrainingAnswer(answer) {
  if (!session?.queue.length || session.answer !== null || session.unavailable ||
      (!session.spelling && !session.options.includes(answer))) return;
  session.answer = answer;
  const card = session.queue[0];
  const correct = correctTrainingAnswer();
  if (!correct) session.wrong.add(card.id);
  render();
  const readSentence = session.cloze;
  const audioButton = view.querySelector(readSentence ? ".training-answer [data-sentence]" : ".training-answer [data-say]");
  playAnswerFeedback(correct, card, readSentence, audioButton);
  const next = view.querySelector("[data-next]");
  next?.focus({ preventScroll: true });
  if (correct) next?.scrollIntoView({ block: "center" });
}

function showInterfaceLocaleOptions(show) {
  interfaceLocaleToggle.setAttribute("aria-expanded", String(show));
  interfaceLocaleOptions.hidden = !show;
  for (const button of interfaceLocaleButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.interfaceLocale === MokaLocale.get()));
  }
}
settings.addEventListener("click", () => {
  showInterfaceLocaleOptions(false);
  settingsDialog.showModal();
  settingsDialog.querySelector("#settings-title").focus({preventScroll:true});
});
// A real button in the modal catches touch without relying on ::backdrop hit testing.
settingsDialog.querySelector(".settings-backdrop").addEventListener("click", () => settingsDialog.close());
interfaceLocaleToggle.addEventListener("click", () => showInterfaceLocaleOptions(interfaceLocaleOptions.hidden));
function switchLocale(nextLocale) {
  if (nextLocale === MokaLocale.get()) return;
  stopStudySounds();
  MokaLocale.set(nextLocale);
  state.meaningLocale = MokaLocale.get();
  if (session?.queue.length && session.answer === null) prepareQuestion();
  render();
}
for (const button of quickLocales) {
  button.addEventListener("click", () => switchLocale(button.dataset.quick));
}
for (const button of interfaceLocaleButtons) {
  button.addEventListener("click", () => {
    switchLocale(button.dataset.interfaceLocale);
    showInterfaceLocaleOptions(false);
    interfaceLocaleToggle.focus({preventScroll:true});
  });
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const welcomeLocale = button.dataset.welcomeLocale;
  if ((welcomeLocale === "zh" || welcomeLocale === "en") && view.contains(button) &&
      !state.setupComplete && !checkingAccount && !accountPlanStatus) {
    welcomeComplete = true;
    try { localStorage.setItem(welcomeKey, "1"); } catch {}
    editingPlan = false;
    MokaLocale.set(welcomeLocale);
    state.meaningLocale = MokaLocale.get();
    render();
    view.querySelector("#study-plan-title")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    return;
  }
  const { level, plan, page: target, start, study: studyMode, option, say, sentence, verbCard, verbLookup, verbAudio, spellingKey } = button.dataset;
  const { unit, unitChoice, unitSerial } = button.dataset;
  if (unit === "exit") {
    pauseLearningUnit();
    stopStudySounds();
    render();
    window.scrollTo(0, 0);
  } else if (learningOpen && (unit === "next" || unit === "defer")) {
    advanceLearningUnit(unit === "defer");
  } else if (learningOpen && button.hasAttribute("data-unit-play")) {
    playLearningQuestion(button);
  } else if (learningOpen && unitChoice !== undefined) {
    submitLearningChoice(Number(unitSerial), Number(unitChoice));
  } else if (level && level !== state.levels[state.language]) {
    selectCourse(state.language, level);
    view.querySelector(`[data-level="${level}"]`)?.focus({ preventScroll: true });
  } else if (plan) {
    if (settingsDialog.open) settingsDialog.close();
    pauseLearningUnit();
    editingPlan = plan === "edit";
    stopStudySounds();
    render();
    (editingPlan ? view.querySelector('[name="language"]') : settings)?.focus();
    window.scrollTo(0, 0);
  } else if (button.hasAttribute("data-verb-preview-back")) {
    button.closest("dialog")?.close();
  } else if (button.dataset.verbPreview) {
    const card = learningCardFor(button.dataset.verbPreview);
    if (card && conjugationPreviewAvailable(card)) openConjugationPreview(card, button);
  } else if (button.hasAttribute("data-verb-back")) {
    stopStudySounds();
    returnToVerbIndex();
  } else if (target) {
    pauseLearningUnit();
    verbBackState = null;
    if (target === "verbs") { verbQuery = ""; returnWord = null; }
    else if (target !== "words") returnWord = null;
    if (target === "classroom") classroom.open();
    page = target;
    session = null;

    stopStudySounds();
    render();
    window.scrollTo(0, 0);
    if (target === "words" && returnWord) {
      document.getElementById("word-" + returnWord)?.scrollIntoView({ block: "center" });
      returnWord = null;
    }
  } else if (verbCard) {
    const raw=[...builtIn, ...state.custom].find(candidate => candidate.id === verbCard);
    const card=page==="words"&&!learningOpen&&!session?frLegacyDictionary.project(raw,state):raw;
    if (!card || card.language !== state.language) return;
    returnWord = card.id;
    verbBackState = null;
    verbQuery = card.term;
    page = "verbs";
    render();
    window.scrollTo(0, 0);
  } else if (verbLookup) {
    rememberVerbIndex();
    verbQuery = verbLookup;
    renderVerbs();
    view.querySelector(".verb-result h2")?.focus();
  } else if (verbAudio) {
    speak({ term: verbAudio, language: state.language }, false, button);
  } else if (spellingKey) {
    const input = button.form.elements.spelling;
    const { selectionStart, selectionEnd } = input;
    if (input.value.length - (selectionEnd - selectionStart) < input.maxLength) {
      input.setRangeText(spellingKey, selectionStart, selectionEnd, "end");
    }
    input.focus();
  } else if (studyMode) {
    const { due, fresh, pendingConsolidation, deferred, goalReached, reviewedToday, extraAvailable } = selections();
    if (studyMode === "replay") {
      if (!due.length && !pendingConsolidation.length && !hasReviewCheckpoint() && reviewedToday.length)
        openReplayReview(reviewedToday);
      return;
    }
    if (studyMode === "extra") {
      if (page === "today" && goalReached && !due.length && !pendingConsolidation.length &&
          !hasReviewCheckpoint() && extraAvailable.length)
        openLearningUnit(shuffle(extraAvailable).slice(0, state.dailyGoal));
      return;
    }
    if (studyMode === "new" || studyMode === "strengthen") {
      openLearningUnit(studyMode === "new" ? fresh : deferred.slice(0, state.dailyGoal), studyMode === "strengthen");
      return;
    }
    pauseLearningUnit();
    const cards = [...due, ...pendingConsolidation];
    openLearningUnit(cards, false, true);
  } else if (start === "training" || start === "training-next") {
    if (page !== "training" || (start === "training-next" && (!session || session.queue.length))) return;
    const { learned } = selections();
    const available = trainingCandidates(learned, start === "training-next" ? session.roundIds : undefined);
    begin(shuffle(available).slice(0, trainingRoundSize));
  } else if (say || sentence) {
    speak([...builtIn, ...state.custom].find(card => card.id === (say || sentence)), Boolean(sentence), button);
  } else if (option !== undefined) {
    submitTrainingAnswer(option);
  } else if (button.hasAttribute("data-training-skip") && page === "training" && session?.unavailable) {
    stopStudySounds();
    session.queue.shift();
    session.skipped++;
    prepareQuestion();
    render();
    view.querySelector(".unit-heading, .training-result-title")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  } else if (button.hasAttribute("data-next") && session && session.answer !== null) {
    stopStudySounds();
    const correct = correctTrainingAnswer();
    const card = session.queue.shift();
    if (correct) session.completed++;
    else session.queue.splice(2, 0, card);
    prepareQuestion();
    render();
    view.querySelector(".training-result-title")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
});

view.addEventListener("submit", event => {
  if (event.target.id === "spelling-answer") {
    event.preventDefault();
    const input = event.target.elements.spelling;
    if (input.value.trim()) submitTrainingAnswer(input.value.trim());
    else {
      view.querySelector("#spelling-message").textContent = "请先写下答案。";
      input.focus();
    }
    return;
  }
  if (event.target.id === "verb-search") {
    event.preventDefault();
    const data = new FormData(event.target);
    const nextQuery = data.get("verb").trim();
    const matched = findVerbs(state.language, nextQuery).length > 0;
    const expanded = Boolean(view.querySelector("[data-verb-index]")?.open);
    if (matched) rememberVerbIndex();
    verbQuery = nextQuery;
    renderVerbs();
    if (matched) view.querySelector(".verb-result h2")?.focus();
    else {
      const index = view.querySelector("[data-verb-index]");
      if (index) index.open = expanded;
      view.querySelector("#verb-search input")?.focus();
    }
    return;
  }
  if (event.target.id === "learning-plan") {
    event.preventDefault();
    const data = new FormData(event.target);
    const language = data.get("language");
    const level = data.get("level");
    const dailyGoal = Number(data.get("dailyGoal"));
    if (!Object.hasOwn(courseLevels, language) || !courseLevels[language].includes(level) ||
        !Number.isSafeInteger(dailyGoal) || dailyGoal < 1) {
      view.querySelector("#plan-message").textContent = "请选择语言和等级，并填写至少 1 个新词。";
      return;
    }

    selectCourse(language, level, dailyGoal);
    return;
  }
  if (event.target.id !== "add-word") return;
  event.preventDefault();
  const data = Object.fromEntries([...new FormData(event.target)].map(([key, value]) => [key, value.trim().normalize("NFC")]));
  const message = view.querySelector("#form-message");
  const { term, zh, en, pos, gender, ipa, note, example, exampleZh, exampleEn } = data;
  if (!term || !/\p{L}|\p{N}/u.test(term) || /___/u.test(term) || (!zh && !verifiedEnglish(en))) {
    message.textContent = uiText("请填写词或表达，并至少填写一种释义。", "Enter a word or phrase and at least one meaning.");
    event.target.elements[term ? "zh" : "term"].focus();
    return;
  }
  if (en && !verifiedEnglish(en)) {
    message.textContent = uiText("英文释义请使用英文；中文请填在中文释义栏。", "Use English in the English meaning field, and Chinese in the Chinese meaning field.");
    event.target.elements.en.focus();
    return;
  }
  const exampleFields = quickAddExample(example, term);
  if (!exampleFields) {
    message.textContent = uiText("填空例句只可使用一个 ___，且空格前后需有例句内容。", "A gap example must contain exactly one ___ and some sentence context.");
    event.target.elements.example.focus();
    return;
  }
  const { language, levels: selectedLevels } = state;
  const key = value => typeof value === "string" ? learningTextKey(value) : "";
  if ([...builtIn, ...state.custom].some(card => card.language === language && key(card.term) === key(term))) {
    message.textContent = uiText("这个表达已经在当前语言的词库里。", "This expression is already in this language’s vocabulary.");
    event.target.elements.term.focus();
    return;
  }
  const id = "custom-" + Date.now() + "-" + Math.random().toString(36).slice(2);
  const card = { id, custom: true, quickAdd: true, language, level: selectedLevels[language], ...(language === "de" && selectedLevels[language] === "C2" && germanAdvancedAvailable ? {germanAdvancedCustom:true} : {}), term, zh, en,
    ...exampleFields, exampleZh, exampleEn, pos: normalizedPos(pos), gender, ipa: ipa.replace(/^\/|\/$/g, "").trim(), note };
  if (!persistStudyState(current => ({ ...current, custom: [card, ...current.custom] }))) {
    message.textContent = uiText("没能保存，请稍后重试。", "Couldn’t save. Please try again.");
    return;
  }
  globalThis.scheduleProgressSync?.();
  render();
  view.insertAdjacentHTML("afterbegin", `<p role="status">${uiText("已加入词库。", "Added to vocabulary.")}</p>`);
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) { stopStudySounds(); resetFeedbackAudio(); }
  if (!learningOpen || activeLearningUnit()?.phase === "complete") return;
  if (document.hidden) {
    clearTimeout(learningAdvanceTimer);
    if (learningClock !== null) mutateLearningUnit(unit => unit, activeLearningUnit(), false);
  } else {
    learningClock = Date.now();
    render();
  }
});
window.addEventListener("blur", () => { stopStudySounds(); resetFeedbackAudio(); });
window.addEventListener("pagehide", () => {
  stopStudySounds();
  resetFeedbackAudio();
  pauseLearningUnit();
});
window.addEventListener("pageshow", event => { if (event.persisted) { resetFeedbackAudio(); render(); } });

const classroom = createClassroom(view);
render();
