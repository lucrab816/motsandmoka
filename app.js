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
    (independentFrenchB1Enabled ? !legacyFrenchB1(card) : !card.independentB1R2) && !legacyFrenchB2(card) && !legacyFrenchG2(card));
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
    if (germanB1B2Special(card)) return false;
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
  return `<button type="button" data-say="${escapeHtml(card.id)}" aria-label="播放 ${escapeHtml(card.term)} 的发音" class="word-play"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4Q6 2 8 3L21 11Q23 12 21 13L8 21Q6 22 6 20Z"/></svg></button>`;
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
    ${card.quickAdd && !example && !translations.length ? "" : `<div class="example">${!card.quickAdd || example ? `<div class="flex example-original"><p lang="${card.language}">${escapeHtml(example)}</p><button type="button" class="example-play" data-sentence="${escapeHtml(card.id)}" aria-label="${english ? "Play example" : "播放例句"}"></button></div>` : ""}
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
    const unlearned = selected.filter(card => !state.history[card.id]);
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
      .map(card => [card.id, card])).values()].sort((a, b) => Number(Boolean(b.source)) - Number(Boolean(a.source)));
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
          italianG1Archive.has(card.id) ? uiText("旧版词卡", "Legacy card") : undefined)).join("") : '<p class="muted">学完的词会出现在这里。</p>'}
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
    const card = [...builtIn, ...state.custom].find(candidate => candidate.id === verbCard);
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
