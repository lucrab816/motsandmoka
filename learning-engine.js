const learningRules = Object.freeze({
  unitSize: 10,
  correctInARow: 3,
  distinctModes: 3,
  retryGap: [3, 5],
  deferAfterErrors: 3,
  correctFeedbackMs: 500,
  optionCount: 4
});

const learningModes = ["wordMeaning", "meaningWord", "listenWord", "listenMeaning", "cloze"];
const listeningModes = new Set(["listenWord", "listenMeaning", "listenCloze"]);
const posAliases = {
  noun: "n n:sg n:pl nom nc nn noun",
  proper: "np npr proper propn",
  verb: "v ver vv aux verb",
  adjective: "adj aj adjective",
  adverb: "adv ad adverb",
  pronoun: "pron pro prn pronoun",
  conjunction: "conj kon cnj cco conjunction",
  preposition: "prep prp pre adp preposition",
  determiner: "det art determiner",
  interjection: "int itj interj interjection",
  numeral: "num number numeral",
  abbreviation: "abb abbr abbreviation",
  foreign: "for foreign",
  phrase: "loc phrase expr expression",
  particle: "part particle"
};
const posCodes = new Map(Object.entries(posAliases).flatMap(([name, aliases]) =>
  aliases.split(" ").map(alias => [alias, name])));
const posLabels = {
  noun: ["名词", "noun"], proper: ["专有名词", "proper noun"], verb: ["动词", "verb"],
  adjective: ["形容词", "adjective"], adverb: ["副词", "adverb"], pronoun: ["代词", "pronoun"],
  conjunction: ["连词", "conjunction"], preposition: ["介词", "preposition"], determiner: ["限定词", "determiner"],
  interjection: ["感叹词", "interjection"], numeral: ["数词", "numeral"], abbreviation: ["缩写", "abbreviation"],
  foreign: ["外来词", "foreign word"], phrase: ["固定表达", "expression"], particle: ["助词", "particle"]
};

function normalizedPos(value) {
  const code = typeof value === "string" ? value.trim().toLowerCase() : "";
  return posCodes.get(code) ?? posCodes.get(code.split(":")[0]) ?? "";
}

function learningTextKey(value) {
  return value.normalize("NFC").trim().toLowerCase().replace(/’/g, "'").replace(/\s+/g, " ");
}

function makeLearningUnit(cards, locale, now) {
  return {
    id: globalThis.crypto?.randomUUID?.() ?? now + "-" + Math.random().toString(36).slice(2),
    revision: 0, locale, phase: "cards", index: 0, ids: cards.map(card => card.id),
    queue: [], current: null, feedback: null, attempts: 0, correct: 0, elapsedMs: 0,
    serial: 0, records: Object.fromEntries(cards.map(card => [card.id, {
      status: "pending", attempts: 0, errors: 0, streak: [], lastMode: "",
      audioUnavailable: false, readyAt: 0
    }]))
  };
}

function verifiedEnglish(text) {
  return typeof text === "string" && !/[\u3400-\u9fff]/u.test(text) ? text.trim() : "";
}
function quickAddMeaningLocale(card, locale) {
  if (!card.quickAdd) return locale;
  if (locale === "en" && !verifiedEnglish(card.en) && card.zh) return "zh";
  if (locale !== "en" && !card.zh && verifiedEnglish(card.en)) return "en";
  return locale;
}

function quizMeaningLanguage(card, locale) {
  return quickAddMeaningLocale(card, locale) === "en" ? "en" : "zh-CN";
}

function learningMeaning(card, locale) {
  return quickAddMeaningLocale(card, locale) === "en" ? verifiedEnglish(card.en) : (card.zh || "");
}

const italianReviewedQuiz = typeof italianAdvancedReviewed === "undefined" ? null : italianAdvancedReviewed;
const italianReviewedClozeDisabled = new Set(italianReviewedQuiz?.clozeDisabled ?? []);
const italianReviewedBlocks = new Map();
for (const [left, right] of italianReviewedQuiz?.blockedPairs ?? []) {
  for (const [id, other] of [[left, right], [right, left]]) {
    if (!italianReviewedBlocks.has(id)) italianReviewedBlocks.set(id, new Set());
    italianReviewedBlocks.get(id).add(other);
  }
}
function learningCloze(card) {
  if(card?.frDictionaryTarget)card=builtInById.get(card.frDictionaryTarget);
  if (card.independentItalianAdvanced && italianReviewedClozeDisabled.has(card.id)) return null;
  if (independentFrenchG2Enabled && frenchG2UnverifiedCloze.has(card.id)) return null;
  if (typeof card.sentence !== "string" || card.sentence.split("___").length !== 2) return null;
  const answer = card.clozeAnswer || fullSentence(card).slice(
    card.sentence.indexOf("___"), fullSentence(card).length - card.sentence.split("___")[1].length
  );
  return answer.trim() ? { prompt: card.sentence, answer } : null;
}

// A choice is ambiguous if its text, known equivalence or a translated sense can
// stand in for another option. This is intentionally conservative, not a thesaurus.
const spanishQuizPolicy = typeof spanishA1Release === "undefined" ? null : spanishA1Release;
const spanishA1Blocks = new Map();
for (const [a, b] of spanishQuizPolicy?.blockedPairs ?? []) {
  if (!spanishA1Blocks.has(a)) spanishA1Blocks.set(a, new Set());
  if (!spanishA1Blocks.has(b)) spanishA1Blocks.set(b, new Set());
  spanishA1Blocks.get(a).add(b);
  spanishA1Blocks.get(b).add(a);
}
const spanishA1NewIds = new Set(spanishQuizPolicy?.newCardIds ?? []);
// Reviewed Spanish B1 distractor policy. All pairs are bidirectional; context-only
// pairs are not treated as synonyms outside cloze (including listenCloze).
const spanishB1QuizPolicy = typeof spanishB1Reviewed === "undefined" ? null : spanishB1Reviewed;
const spanishB1ReviewedIds = new Set(spanishB1QuizPolicy?.cardIds ?? []);
function spanishB1BlockMap(pairs) {
  const map = new Map();
  for (const [a, b] of pairs ?? []) {
    if (!spanishB1ReviewedIds.has(a) || !spanishB1ReviewedIds.has(b)) continue;
    for (const [id, other] of [[a, b], [b, a]]) {
      if (!map.has(id)) map.set(id, new Set());
      map.get(id).add(other);
    }
  }
  return map;
}
const spanishB1Blocks = spanishB1BlockMap(spanishB1QuizPolicy?.blockedPairs);
const spanishB1ClozeBlocks = spanishB1BlockMap(spanishB1QuizPolicy?.clozeBlockedPairs);
function spanishB1CardReady(card) {
  return Boolean(card?.independentSpanishB1 && card.language === "es" && card.level === "B1" && spanishB1ReviewedIds.has(card.id));
}
function spanishB1PairBlocked(a, b, mode) {
  return spanishB1CardReady(a) && spanishB1CardReady(b) && (
    spanishB1Blocks.get(a.id)?.has(b.id) ||
    ((mode === "cloze" || mode === "listenCloze") && spanishB1ClozeBlocks.get(a.id)?.has(b.id)));
}
// A2 candidate fences are distinct from B1/A1 and context-only pairs stay in cloze.
const spanishA2QuizPolicy = typeof spanishA2Reviewed === "undefined" ? null : spanishA2Reviewed;
const spanishA2ReviewedIds = new Set(spanishA2QuizPolicy?.cardIds ?? []);
function spanishA2BlockMap(pairs) {
  const map = new Map();
  for (const [a, b] of pairs ?? []) {
    if (!spanishA2ReviewedIds.has(a) || !spanishA2ReviewedIds.has(b)) continue;
    for (const [id, other] of [[a, b], [b, a]]) {
      if (!map.has(id)) map.set(id, new Set());
      map.get(id).add(other);
    }
  }
  return map;
}
const spanishA2Blocks = spanishA2BlockMap(spanishA2QuizPolicy?.blockedPairs);
const spanishA2ClozeBlocks = spanishA2BlockMap(spanishA2QuizPolicy?.clozeBlockedPairs);
function spanishA2CardReady(card) {
  return Boolean(card?.independentSpanishA2 && card.language === "es" && card.level === "A2" && spanishA2ReviewedIds.has(card.id));
}
function spanishA2PairBlocked(a, b, mode) {
  return spanishA2CardReady(a) && spanishA2CardReady(b) && (
    spanishA2Blocks.get(a.id)?.has(b.id) ||
    ((mode === "cloze" || mode === "listenCloze") && spanishA2ClozeBlocks.get(a.id)?.has(b.id)));
}
// Internal Spanish B2 exact ID policy; no global synonym or morphology rule.
const spanishB2QuizPolicy = typeof spanishB2Reviewed === "undefined" ? null : spanishB2Reviewed;
const spanishB2ReviewedIds = new Set(spanishB2QuizPolicy?.cardIds ?? []);
const spanishB2Blocks = new Map();
for (const [a, b, scope] of spanishB2QuizPolicy?.pairs ?? []) {
  if (!(spanishB2ReviewedIds.has(a) || spanishB2ReviewedIds.has(b)) ||
      !["all", "cloze", "listening"].includes(scope)) continue;
  for (const [id, other] of [[a, b], [b, a]]) {
    if (!spanishB2Blocks.has(id)) spanishB2Blocks.set(id, new Map());
    spanishB2Blocks.get(id).set(other, scope);
  }
}
function spanishB2CardReady(card) {
  return Boolean(card?.independentSpanishB2 && card.language === "es" &&
    card.level === "B2" && spanishB2ReviewedIds.has(card.id));
}
function spanishB2PairBlocked(a, b, mode) {
  if (a.language !== "es" || b.language !== "es" ||
      !(spanishB2CardReady(a) || spanishB2CardReady(b))) return false;
  const scope = spanishB2Blocks.get(a.id)?.get(b.id);
  return scope === "all" ||
    (scope === "cloze" && (mode === "cloze" || mode === "listenCloze")) ||
    (scope === "listening" && listeningModes.has(mode));
}
// A blocked cross-level ID's identical visible label can re-enter through a
// different, in-cohort B2 ID. Resolve the real peer IDs, not inferred synonyms.
function spanishB2OptionBlocks(card, mode, optionText) {
  const keys = new Set();
  if (!spanishB2CardReady(card)) return keys;
  for (const [otherId] of spanishB2Blocks.get(card.id) ?? []) {
    const other = builtInById.get(otherId);
    if (other && spanishB2PairBlocked(card, other, mode)) {
      const key = quizLabelKey(optionText(other));
      if (key) keys.add(key);
    }
  }
  return keys;
}
// Reviewed Spanish C1: explicit symmetric pair blocks.
const spanishC1Policy = typeof spanishC1Reviewed === "undefined" ? null : spanishC1Reviewed;
const spanishC1Ids = new Set(spanishC1Policy?.ids ?? []);
const spanishC1Blocks = new Map();
for (const [a,b] of spanishC1Policy?.pairs ?? []) {
  if (a === b || !(spanishC1Ids.has(a) || spanishC1Ids.has(b))) continue;
  for (const [id,peer] of [[a,b],[b,a]]) {
    if (!spanishC1Blocks.has(id)) spanishC1Blocks.set(id,new Set());
    spanishC1Blocks.get(id).add(peer);
  }
}
function spanishC1CardReady(c) {
  return Boolean(c?.independentSpanishC1 && c.language === "es" && c.level === "C1" && spanishC1Ids.has(c.id));
}
function spanishC1PairBlocked(a,b) {
  return a.language === "es" && b.language === "es" && (spanishC1CardReady(a) || spanishC1CardReady(b)) &&
    Boolean(spanishC1Blocks.get(a.id)?.has(b.id));
}
function spanishC1OptionBlocks(card, optionText) {
  if (!spanishC1CardReady(card)) return new Set();
  return new Set([...(spanishC1Blocks.get(card.id) ?? [])].flatMap(id => {
    const other = builtInById.get(id);
    return other && spanishC1PairBlocked(card,other) ? [quizLabelKey(optionText(other))] : [];
  }).filter(Boolean));
}
const spanishC2Policy = typeof spanishC2Reviewed === "undefined" ? null : spanishC2Reviewed;
const spanishC2Ids = new Set(spanishC2Policy?.ids ?? []);
const spanishC2Blocks = new Map();
for (const [a,b] of spanishC2Policy?.pairs ?? []) {
  if (a === b || !(spanishC2Ids.has(a) || spanishC2Ids.has(b))) continue;
  for (const [id,peer] of [[a,b],[b,a]]) {
    if (!spanishC2Blocks.has(id)) spanishC2Blocks.set(id,new Set());
    spanishC2Blocks.get(id).add(peer);
  }
}
function spanishC2CardReady(c) {
  return Boolean(c?.independentSpanishC2 && c.language === "es" && c.level === "C2" && spanishC2Ids.has(c.id));
}
function spanishC2PairBlocked(a,b) {
  return a.language === "es" && b.language === "es" && (spanishC2CardReady(a) || spanishC2CardReady(b)) &&
    Boolean(spanishC2Blocks.get(a.id)?.has(b.id));
}
function spanishC2OptionBlocks(card, optionText) {
  if (card.language !== 'es' || !spanishC2Blocks.has(card.id)) return new Set();
  return new Set([...(spanishC2Blocks.get(card.id) ?? [])].flatMap(id => {
    const other = builtInById.get(id);
    return other && spanishC2PairBlocked(card,other) ? [quizLabelKey(optionText(other))] : [];
  }).filter(Boolean));
}
// Review scope follows the adjudicated German risk table: same-risk cards are
// blocked both ways, but context-only alternatives are not treated as synonyms.
const germanA1A2Policy = typeof germanA1A2Release === "undefined" ? null : germanA1A2Release;
const germanA1A2Ids = new Set(germanA1A2Policy?.cards?.map(row => row.candidate_id) ?? []);
function germanA1A2Ready() {
  const d = germanA1A2Policy;
  return Boolean(d && germanA1A2Ids.size === 2114 && d.cards.length === 2114 &&
    d.cards.filter(c => c.level === "A1").length === 932 &&
    d.cards.filter(c => c.level === "A2").length === 1182 &&
    d.allPairs.length === 325 && d.clozePairs.length === 931 &&
    [...d.allPairs, ...d.clozePairs].every(([a,b]) => a !== b && germanA1A2Ids.has(a) && germanA1A2Ids.has(b)));
}
const germanB1B2Policy = typeof germanB1B2Review === "undefined" ? null : germanB1B2Review;
const germanB1B2Ids = new Set(germanB1B2Policy?.cards?.map(row => row.candidate_id) ?? []);
function germanB1B2Ready() {
  const d = germanB1B2Policy;
  const ids = new Set([...germanA1A2Ids, ...germanB1B2Ids]);
  return Boolean(d && ids.size === 4499 && germanB1B2Ids.size === 2385 && d.cards.length === 2385 &&
    d.cards.filter(c => c.level==="B1").length===1092 && d.cards.filter(c => c.level==="B2").length===1293 &&
    d.pairs.length===1331 && new Set(d.pairs.map(([a,b])=>[a,b].sort().join("/"))).size===1331 &&
    d.pairs.every(([a,b])=>a!==b && ids.has(a) && ids.has(b)) &&
    Object.keys(d.special).length===83 && Object.keys(d.special).every(id=>germanB1B2Ids.has(id)));
}
const germanB1B2Active = germanA1A2Ready() && germanB1B2Ready();
const germanAdvancedPolicy = germanB1B2Policy?.advanced;
const germanAdvancedIds = new Set(germanAdvancedPolicy?.cards?.map(row=>row.candidate_id) ?? []);
function germanAdvancedReady() {
  const d = germanAdvancedPolicy, allIds = new Set([...germanA1A2Ids, ...germanB1B2Ids, ...germanAdvancedIds]);
  return Boolean(germanB1B2Active && d && d.cards.length===1173 && germanAdvancedIds.size===1173 && allIds.size===5672 &&
    d.cards.filter(c=>c.level==="A2").length===1 && d.cards.filter(c=>c.level==="B1").length===11 && d.cards.filter(c=>c.level==="B2").length===80 && d.cards.filter(c=>c.level==="C1").length===869 && d.cards.filter(c=>c.level==="C2").length===212 &&
    d.pairs.length===150 && d.pairs.every(([a,b])=>a!==b && allIds.has(a)&&allIds.has(b)) &&
    new Set(d.pairs.map(pair=>pair.join("/"))).size===d.pairs.length &&
    d.special.length===178 && d.special.every(id=>germanAdvancedIds.has(id)) &&
    d.contextOnly.length===2 && d.contextOnly.every(id=>d.special.includes(id)));
}
const germanAdvancedActive = germanAdvancedReady();
const germanAdvancedSpecialIds = new Set(germanAdvancedActive ? germanAdvancedPolicy.special : []);
const germanAdvancedContextIds = new Set(germanAdvancedActive ? germanAdvancedPolicy.contextOnly : []);
function germanContextOnly(card) {
  return card?.language === "de" && germanAdvancedContextIds.has(card.id);
}
const germanB1B2Risk = new Map();
for (const [a,b] of germanB1B2Active ? [...germanB1B2Policy.pairs, ...(germanAdvancedActive ? germanAdvancedPolicy.pairs : [])] : []) {
  for (const [id,peer] of [[a,b],[b,a]]) {
    if (!germanB1B2Risk.has(id)) germanB1B2Risk.set(id,new Set());
    germanB1B2Risk.get(id).add(peer);
  }
}
function germanB1B2Special(card) {
  return Boolean(germanB1B2Active && card?.independentGermanA1A2 && (Object.hasOwn(germanB1B2Policy.special,card.id) || germanAdvancedSpecialIds.has(card.id)));
}
const germanA1A2AllBlocks = new Map(), germanA1A2ClozeBlocks = new Map();
for (const [map,pairs] of [[germanA1A2AllBlocks,germanA1A2Policy?.allPairs],[germanA1A2ClozeBlocks,germanA1A2Policy?.clozePairs]]) {
  for (const [a,b] of pairs ?? []) {
    if (a === b || !germanA1A2Ids.has(a) || !germanA1A2Ids.has(b)) continue;
    for (const [id,peer] of [[a,b],[b,a]]) {
      if (!map.has(id)) map.set(id,new Set());
      map.get(id).add(peer);
    }
  }
}
function germanA1A2IsCloze(mode) {
  return mode === "cloze" || mode === "listenCloze";
}
function germanA1A2PairBlocked(a,b,mode) {
  return Boolean(a?.independentGermanA1A2 && b?.independentGermanA1A2 &&
    (germanB1B2Risk.get(a.id)?.has(b.id) || germanA1A2AllBlocks.get(a.id)?.has(b.id) ||
      (germanA1A2IsCloze(mode) && germanA1A2ClozeBlocks.get(a.id)?.has(b.id))));
}
function germanA1A2OptionBlocks(card,mode,optionText) {
  if (!card.independentGermanA1A2) return new Set();
  return new Set([...(germanB1B2Risk.get(card.id) ?? []), ...(germanA1A2AllBlocks.get(card.id) ?? []),
    ...(germanA1A2IsCloze(mode) ? germanA1A2ClozeBlocks.get(card.id) ?? [] : [])]
    .flatMap(id => {
      const other = builtInById.get(id);
      return other && germanA1A2PairBlocked(card,other,mode) ? [quizLabelKey(optionText(other))] : [];
    }).filter(Boolean));
}
const quizChoiceRevision = 1;
function quizChoiceRevisionFor(card) {
  // Any Italian question may have both members of the new reviewed family as
  // distractors; rebuild unanswered Italian checkpoints only, not feedback.
  if (card?.language === "it") return 11;
  if (card?.independentGermanA1A2) return germanAdvancedActive ? 12 : germanB1B2Active ? 10 : 9;
  if (card?.independentSpanishC2) return 8;
  if (card?.independentSpanishC1) return 7;
  if (card?.independentSpanishB2) return 6;
  if (card?.independentSpanishA2) return 5;
  if (card?.independentSpanishB1) return 4;
  if (card?.independentSpanishA1) return 3;
  return independentFrenchG2Enabled && (card?.independentB2R1 || card?.independentFrenchG2)
    ? 2 : quizChoiceRevision;
}
const frenchG2BlockedById = new Map();
if (independentFrenchG2Enabled) {
  for (const [left, right] of frenchG2RiskPairs) {
    for (const [id, other] of [[left, right], [right, left]]) {
      if (!frenchG2BlockedById.has(id)) frenchG2BlockedById.set(id, new Set());
      frenchG2BlockedById.get(id).add(other);
    }
  }
}
const quizRiskKeys = new Map();
const quizFamilies = [
  // Equivalent causal connectors; includes archived, current and migrated IDs.
  ["it", "pertanto", "dunque"],
  ["fr", "inversement", "à l’inverse"],
  ["fr", "se répandre", "se propager", "se généraliser"],
  ["fr", "ralentir", "fléchir"],
  ["fr", "se traduire par", "aboutir à"],
  ["fr", "escroquer", "arnaquer"],
  ["fr", "en réaction à", "en réponse à"],
  ["fr", "s’acharner", "s’obstiner"],
  ["fr", "s’accentuer", "s’intensifier", "se renforcer"],
  ["fr", "soudainement", "brutalement"],
  ["fr", "à supposer que", "à condition que", "sous réserve de"],
  ["fr", "pour l’heure", "à l’heure actuelle"],
  ["fr", "cela étant", "ceci dit"],
  ["fr", "considérablement", "nettement"],
  ["fr", "insinuer", "suggérer"],
  ["fr", "en vouloir à", "s’en prendre à"],
  ["fr", "lâcher prise", "jeter l’éponge", "se résigner"],
  ["fr", "s’améliorer", "se redresser", "rebondir"]
];
for (const [language, ...terms] of quizFamilies) {
  const keys = terms.map(term => language + "/" + learningTextKey(term));
  for (const key of keys) {
    if (!quizRiskKeys.has(key)) quizRiskKeys.set(key, new Set());
    for (const other of keys) quizRiskKeys.get(key).add(other);
  }
}
function quizLabelKey(text) {
  return learningTextKey(typeof text === "string" ? text : "")
    .replace(/[\u200b-\u200d\uFEFF]/gu, "").replace(/[‐‑–—]/gu, "-")
    .replace(/[\p{P}\s]+$/gu, "").trim();
}
function quizGlossKeys(text, english = false) {
  // A shared sense remains ambiguous when one card gives several alternatives.
  const source = typeof text === "string" ? text : "";
  return new Set([source, ...source.split(/[;；、/／|｜]/u)].map(value => {
    const key = quizLabelKey(value.trim().replace(/^[\s(（]*(?:\d+[.)、]\s*)/u, ""));
    return english ? key.replace(/^(?:to |an? |the )(?=\p{L})/u, "") : key;
  }).filter(Boolean));
}
const quizIdentityCache = new WeakMap();
function quizIdentity(card) {
  if (quizIdentityCache.has(card)) return quizIdentityCache.get(card);
  const identity = {
    labels: new Set([quizLabelKey(card.term), quizLabelKey(card.lemma)].filter(Boolean)),
    zh: quizGlossKeys(card.zh), en: quizGlossKeys(verifiedEnglish(card.en), true),
    ipa: typeof card.ipa === "string" ? card.ipa.normalize("NFD").replace(/[/.·ˈˌ\s]/gu, "").replace(/g/gu, "ɡ") : "",
    picture: card.picture || ""
  };
  identity.risk = new Set([...identity.labels].flatMap(key => [...(quizRiskKeys.get(card.language + "/" + key) || [])]));
  quizIdentityCache.set(card, identity);
  return identity;
}
const quizIntersects = (left, right) => [...left].some(key => right.has(key));
function quizEquivalent(a, b, mode) {
  if(a.language==="fr"&&b.language==="fr"&&(frLegacyApprovedAliases[a.id]?.id===b.id||frLegacyApprovedAliases[b.id]?.id===a.id))return true;
  if(a.frDictionaryTarget)a=builtInById.get(a.frDictionaryTarget);
  if(b.frDictionaryTarget)b=builtInById.get(b.frDictionaryTarget);
  if (a.id === b.id || germanA1A2PairBlocked(a,b,mode) || spanishC2PairBlocked(a,b) || spanishC1PairBlocked(a,b) || spanishB2PairBlocked(a, b, mode) || spanishA2PairBlocked(a, b, mode) || spanishB1PairBlocked(a, b, mode) || italianReviewedBlocks.get(a.id)?.has(b.id) ||
      (a.independentSpanishA1 && b.independentSpanishA1 &&
      spanishA1Blocks.get(a.id)?.has(b.id))) return true;
  const left = quizIdentity(a), right = quizIdentity(b);
  const leftB1 = a.independentB1R2 && frenchB1RiskOptions[a.id];
  const rightB1 = b.independentB1R2 && frenchB1RiskOptions[b.id];
  return Boolean(frenchG2BlockedById.get(a.id)?.has(b.id)) ||
    leftB1?.blocked?.includes(b.id) || rightB1?.blocked?.includes(a.id) ||
    quizIntersects(left.labels, right.labels) ||
    [...right.labels].some(key => left.risk.has(a.language + "/" + key)) ||
    [...left.labels].some(key => right.risk.has(b.language + "/" + key)) ||
    quizIntersects(left.zh, right.zh) || quizIntersects(left.en, right.en) ||
    ((listeningModes.has(mode) || (mode === "cloze" && ((spanishB1CardReady(a) && spanishB1CardReady(b)) ||
      (spanishA2CardReady(a) && spanishA2CardReady(b)) ||
      (spanishB2CardReady(a) && spanishB2CardReady(b)) ||
      (spanishC1CardReady(a) && spanishC1CardReady(b)) ||
      (spanishC2CardReady(a) && spanishC2CardReady(b)))) ||
      (independentFrenchG2Enabled && mode === "cloze" &&
      (a.independentFrenchG2 || a.independentB2R1 || b.independentFrenchG2 || b.independentB2R1))) &&
      Boolean(left.ipa && left.ipa === right.ipa)) ||
    (mode === "pictureWord" && Boolean(left.picture && left.picture === right.picture)) ||
    (mode === "cloze" && Boolean(a.sentence && quizLabelKey(a.sentence) === quizLabelKey(b.sentence)));
}
function quizCohort(card, candidate) {
  // New personal cards may draw from reviewed cards at their own level, but must
  // not become unreviewed distractors for any existing or reviewed question.
  if (candidate.quickAdd && !card.quickAdd) return false;
  if (card.quickAdd) return card.language === candidate.language && card.level === candidate.level &&
    !candidate.custom && typeof candidate.term === "string" && canStudy(candidate) && !frenchG2Unavailable(candidate);
  return card.language === candidate.language && !frenchG2Unavailable(candidate) &&
    Boolean(card.independentGermanA1A2) === Boolean(candidate.independentGermanA1A2) &&
    (!card.independentGermanA1A2 || card.level === candidate.level) &&
    Boolean(card.independentSpanishC2) === Boolean(candidate.independentSpanishC2) &&
    (!card.independentSpanishC2 || (spanishC2CardReady(card) && spanishC2CardReady(candidate))) &&
    Boolean(card.independentSpanishC1) === Boolean(candidate.independentSpanishC1) &&
    (!card.independentSpanishC1 || (spanishC1CardReady(card) && spanishC1CardReady(candidate))) &&
    Boolean(card.independentSpanishB2) === Boolean(candidate.independentSpanishB2) &&
    (!card.independentSpanishB2 || (spanishB2CardReady(card) && spanishB2CardReady(candidate))) &&
    Boolean(card.independentSpanishA2) === Boolean(candidate.independentSpanishA2) &&
    (!card.independentSpanishA2 || (spanishA2CardReady(card) && spanishA2CardReady(candidate))) &&
    Boolean(card.independentSpanishB1) === Boolean(candidate.independentSpanishB1) &&
    (!card.independentSpanishB1 || (spanishB1CardReady(card) && spanishB1CardReady(candidate))) &&
    (!(card.independentFrenchG2 || card.independentItalianAdvanced) || card.level === candidate.level) &&
    ["independentA1V4", "independentA2V03", "independentB1R2", "independentB2R1", "independentFrenchG2", "independentItalianAdvanced"]
    .every(flag => Boolean(card[flag]) === Boolean(candidate[flag]));
}
function learningQuestion(mode, card, pool, locale, keep = () => true, spanishB2RiskMode = mode) {
  if(card.frDictionaryTarget){
    const canonical=builtInById.get(card.frDictionaryTarget);
    const reviewed=(builtInByLanguage.fr??[]).filter(c=>c.source==="Mots & Moka"&&canStudy(c)&&!legacyFrenchG2(c)&&!legacyFrenchA2(c)&&!legacyFrenchB1(c)&&!legacyFrenchB2(c));
    const q=learningQuestion(mode,canonical,reviewed,locale,keep,spanishB2RiskMode);
    return q?{...q,cardId:card.id}:null;
  }
  // Opposite meanings and negation are only tested with full sentence context or explicit combined meaning.
  if (germanContextOnly(card) && ["wordMeaning", "listenMeaning"].includes(mode)) return null;
  if (frenchG2Unavailable(card) || (card.independentSpanishC2 && !spanishC2CardReady(card)) || (card.independentSpanishC1 && !spanishC1CardReady(card)) || (card.independentSpanishB2 && !spanishB2CardReady(card)) ||
      (card.independentSpanishB1 && !spanishB1CardReady(card)) ||
      (card.independentSpanishA2 && !spanishA2CardReady(card))) return null;
  if (card.quickAdd) locale = quickAddMeaningLocale(card, locale);
  const meaning = item => learningMeaning(item, locale);
  const wantsMeaning = mode === "wordMeaning" || mode === "listenMeaning";
  const optionText = mode === "cloze" ? item => learningCloze(item)?.answer || item.term
    : wantsMeaning ? meaning : item => item.term;
  const cloze = mode === "cloze" && learningCloze(card);
  if ((mode === "cloze" && !cloze) || (mode === "pictureWord" && !card.picture)) return null;
  const answer = cloze ? cloze.answer : optionText(card);
  if (!answer?.trim()) return null;

  const pos = normalizedPos(card.pos);
  const rank = item => {
    const distance = Math.abs(levels.indexOf(item.level) - levels.indexOf(card.level));
    return distance + (pos && normalizedPos(item.pos) !== pos ? levels.length : 0);
  };
  const risk = card.independentB1R2 ? frenchB1RiskOptions[card.id] : null;
  const spanishFixed = cloze && card.independentSpanishA1 ? spanishQuizPolicy?.fixedCloze[card.id] : null;
  const cohort = pool.filter(item => quizCohort(card, item) &&
    !(mode === "cloze" && independentFrenchG2Enabled && frenchG2UnverifiedCloze.has(item.id)) &&
    !(cloze && card.independentSpanishA1 && !spanishFixed && spanishA1NewIds.has(item.id)));
  const reviewedIds = spanishFixed || (cloze && risk ? risk.cloze : null);
  const reviewed = reviewedIds ? reviewedIds.map(id => cohort.find(item => item.id === id)) : null;
  const rows = reviewed || shuffle(cohort).sort((a, b) => rank(a) - rank(b));
  const options = [answer], usedCards = [card];
  const prompt = mode === "wordMeaning" ? card.term : mode === "meaningWord" ? meaning(card) : cloze?.prompt ?? "";
  if (mode === "meaningWord" && !prompt.trim()) return null;

  // If a valid alternate has the same displayed spelling as another row, block
  // that label too; it cannot safely be reintroduced under a different card ID.
  const keyOf = value => quizLabelKey(value);
  const blocked = new Set([keyOf(answer), ...spanishB2OptionBlocks(card, spanishB2RiskMode, optionText), ...spanishC1OptionBlocks(card, optionText), ...spanishC2OptionBlocks(card, optionText), ...germanA1A2OptionBlocks(card, mode, optionText)]);
  for (const other of cohort) {
    if (quizEquivalent(card, other, mode) || (spanishB2CardReady(card) && spanishB2PairBlocked(card, other, spanishB2RiskMode))) blocked.add(keyOf(optionText(other)));
  }
  for (const other of rows) {
    if (!other) continue;
    const value = optionText(other);
    const key = keyOf(value);
    if (!key || blocked.has(key) || !keep(value) ||
        (prompt && (mode === "meaningWord" || wantsMeaning) && key === keyOf(prompt))) continue;
    if (usedCards.some(item => quizEquivalent(item, other, mode) || (card.independentGermanA1A2 && (germanA1A2OptionBlocks(item,mode,optionText).has(key) || germanA1A2OptionBlocks(other,mode,optionText).has(keyOf(optionText(item))))) || spanishC2OptionBlocks(item, optionText).has(key) || spanishC2OptionBlocks(other, optionText).has(keyOf(optionText(item))) || (spanishC1CardReady(card) && (spanishC1OptionBlocks(item, optionText).has(key) || spanishC1OptionBlocks(other, optionText).has(keyOf(optionText(item))))) || (spanishB2CardReady(card) && (spanishB2PairBlocked(item, other, spanishB2RiskMode) || spanishB2OptionBlocks(item, spanishB2RiskMode, optionText).has(key) || spanishB2OptionBlocks(other, spanishB2RiskMode, optionText).has(keyOf(optionText(item))))))) continue;
    if (wantsMeaning && options.some(label => quizIntersects(quizGlossKeys(label, locale === "en"), quizGlossKeys(value, locale === "en")))) continue;
    if (cloze && !reviewed && card.language === "fr" && pos === "verb") {
      const target = keyOf(answer), targetLemma = keyOf(card.lemma || card.term);
      if (target !== targetLemma && normalizedPos(other.pos) === "verb" &&
          key === keyOf(other.lemma || other.term)) continue;
      if (target.length >= 5 && key.startsWith(target.slice(0, 3))) continue;
    }
    blocked.add(key);
    usedCards.push(other);
    options.push(value);
    if (options.length === learningRules.optionCount) break;
  }
  // Existing reviewed B1 clozes keep their exact vetted sets or change mode.
  if (options.length !== learningRules.optionCount) return null;
  return { cardId: card.id, mode, prompt, answer, options: shuffle(options), played: false, choiceRev: quizChoiceRevisionFor(card) };
}

function setLearningQuestion(unit, card, pool, hasAudio, fallback = false) {
  if (frenchG2Unavailable(card)) return false;
  const record = unit.records[card.id];
  if (!hasAudio) record.audioUnavailable = true;
  if (card.quickAdd) return setQuickAddQuestion(unit, card, pool, record, fallback);
  const preferred = shuffle(learningModes.filter(mode => !record.audioUnavailable || !listeningModes.has(mode)));
  const needsListening = !record.audioUnavailable && record.streak.length >= learningRules.correctInARow - 1 &&
    !record.streak.some(mode => listeningModes.has(mode));
  const rank = mode => Number(record.streak.includes(mode)) * 4 + Number(mode === record.lastMode) * 2 +
    Number(needsListening && !listeningModes.has(mode)) * 8;
  const slot = unit.ids.indexOf(card.id) % 2;
  const reserveCloze = record.streak.length !== slot && learningCloze(card) && !record.audioUnavailable;
  const modeRank = mode => rank(mode) + (reserveCloze && mode === "cloze" ? 16 : 0);
  preferred.sort((a, b) => modeRank(a) - modeRank(b));
  if (record.audioUnavailable && !learningCloze(card) && learningRules.distinctModes > 2) return false;
  // Reserve one of the normal three answers for a cloze, alternating its presentation.
  if (record.streak.length === slot && learningCloze(card) && (!needsListening || unit.listenNext) &&
      !record.streak.includes("cloze") && !record.streak.includes("listenCloze")) {
    preferred.unshift("cloze");
  }
  for (const mode of preferred) {
    const spanishMode = spanishB2CardReady(card) && mode === "cloze" && unit.listenNext && !record.audioUnavailable ? "listenCloze" : mode;
    const question = learningQuestion(mode, card, pool, unit.locale, undefined, spanishMode);
    if (question) {
      if (mode === "cloze" && unit.listenNext && !record.audioUnavailable) question.mode = "listenCloze";
      const streakModes = new Set(record.streak);
      // Repeating only the available modes cannot satisfy this unit's normal
      // variety requirement. Offer the existing ungraded set-aside flow instead.
      if (record.streak.length >= learningRules.correctInARow - 1 &&
          streakModes.size < learningRules.distinctModes && streakModes.has(question.mode)) continue;
      if (mode === "cloze") unit.listenNext = !unit.listenNext;
      unit.current = { ...question, serial: ++unit.serial, fallback };
      return true;
    }
  }
  return false;
}

function setQuickAddQuestion(unit, card, pool, record, fallback) {
  const available = [];
  for (const mode of shuffle(learningModes)) {
    if (record.audioUnavailable && listeningModes.has(mode)) continue;
    const question = learningQuestion(mode, card, pool, unit.locale);
    if (!question) continue;
    if (mode === "cloze" && unit.listenNext && !record.audioUnavailable) question.mode = "listenCloze";
    available.push(question);
  }
  if (!available.length) return false;
  const distinctRequired = Math.min(learningRules.distinctModes, new Set(available.map(q => q.mode)).size);
  const listeningRequired = available.some(q => listeningModes.has(q.mode));
  const streak = new Set(record.streak);
  const needsListening = listeningRequired && record.streak.length >= learningRules.correctInARow - 1 &&
    !record.streak.some(mode => listeningModes.has(mode));
  const rank = q => Number(streak.has(q.mode)) * 4 + Number(q.mode === record.lastMode) * 2 +
    Number(needsListening && !listeningModes.has(q.mode)) * 8;
  const next = available.sort((a, b) => rank(a) - rank(b))[0];
  if (next.mode === "cloze" || next.mode === "listenCloze") unit.listenNext = !unit.listenNext;
  unit.current = { ...next, serial: ++unit.serial, fallback, distinctRequired, listeningRequired };
  return true;
}

function applyLearningAnswer(unit, answer, now) {
  const question = unit.current;
  if (!question || unit.feedback || !question.options.includes(answer) ||
      (listeningModes.has(question.mode) && !question.played)) return false;
  const record = unit.records[question.cardId];
  const correct = answer === question.answer;
  unit.attempts++;
  record.attempts++;
  record.lastMode = question.mode;
  if (correct) {
    record.readyAt = 0;
    unit.correct++;
    record.streak.push(question.mode);
    if (record.streak.length >= learningRules.correctInARow &&
        new Set(record.streak).size >= (question.distinctRequired ?? learningRules.distinctModes) &&
        (record.audioUnavailable || question.listeningRequired === false || record.streak.some(mode => listeningModes.has(mode)))) {
      record.status = "passed";
    }
  } else {
    record.errors++;
    record.streak = [];
    const [min, max] = learningRules.retryGap;
    record.readyAt = unit.attempts + min + Math.floor(Math.random() * (max - min + 1));
  }
  unit.feedback = {
    correct, answer,
    autoAt: correct && unit.phase === "practice" ? now + learningRules.correctFeedbackMs : null
  };
  return true;
}

function nextLearningCard(unit) {
  if (!unit.queue.length) return null;
  if (unit.phase === "first") return unit.queue.shift();
  const retry = unit.queue.findIndex(id => unit.records[id].readyAt > 0 && unit.records[id].readyAt <= unit.attempts);
  if (retry >= 0) return unit.queue.splice(retry, 1)[0];
  const next = unit.queue.findIndex(id => unit.records[id].readyAt <= unit.attempts);
  // If everyone is cooling down, use the earliest eligible retry instead of stalling.
  const index = next === -1 ? unit.queue.reduce((best, id, i) =>
    unit.records[id].readyAt < unit.records[unit.queue[best]].readyAt ? i : best, 0) : next;
  return unit.queue.splice(index, 1)[0];
}

function unitPercent(unit) {
  const target = learningRules.correctInARow;
  const earned = unit.ids.reduce((sum, id) => {
    const record = unit.records[id];
    return sum + (record.status === "passed" ? target : Math.min(target - 1, record.streak.length));
  }, 0);
  return Math.floor(100 * earned / (target * unit.ids.length));
}

let feedbackAudio;
const feedbackToneGains = new Set();
let feedbackToneCompletion;

function stopFeedbackTone() {
  if (feedbackToneCompletion) clearTimeout(feedbackToneCompletion.timer);
  feedbackToneCompletion = null;
  for (const gain of feedbackToneGains) gain.disconnect();
  feedbackToneGains.clear();
}

// A backgrounded WebKit/Chromium context can be closed or interrupted.
// Never revive an old context outside the next explicit playback gesture.
function resetFeedbackAudio() {
  stopFeedbackTone();
  const old = feedbackAudio;
  feedbackAudio = undefined;
  try { if (old && old.state !== "closed") old.close?.()?.catch?.(() => {}); } catch {}
}

function playResultTone(correct, afterTone) {
  playNotes(correct ? [659, 988] : [410, 260], !correct, afterTone);
}

function playNotes(notes, descending = false, afterTone) {
  if (activeSpeech) return;
  keepStudyPlaybackMode();
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) { afterTone?.(); return; }
  stopFeedbackTone();
  if (feedbackAudio && ["closed", "interrupted"].includes(feedbackAudio.state)) resetFeedbackAudio();
  const completion = { timer: null };
  feedbackToneCompletion = completion;
  const current = () => feedbackToneCompletion === completion;
  function finish() {
    if (!current()) return;
    stopFeedbackTone();
    afterTone?.();
  }
  try {
    feedbackAudio ??= new Audio();
    const context = feedbackAudio;
    function schedule() {
      if (!current() || feedbackAudio !== context) return;
      if (context.state !== "running") { finish(); return; }
      clearTimeout(completion.timer);
      try {
        notes.forEach((hz, index) => {
          const start = context.currentTime + 0.13 * index;
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.frequency.setValueAtTime(hz, start);
          if (descending) oscillator.frequency.exponentialRampToValueAtTime(hz * 0.73, start + 0.15);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.exponentialRampToValueAtTime(0.12, start + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.21);
          oscillator.connect(gain).connect(context.destination);
          feedbackToneGains.add(gain);
          oscillator.onended = () => {
            if (feedbackToneGains.delete(gain)) gain.disconnect();
            if (feedbackToneGains.size === 0) finish();
          };
          oscillator.start(start);
          oscillator.stop(start + 0.22);
        });
        if (current()) completion.timer = setTimeout(finish, Math.ceil((0.13 * Math.max(0, notes.length - 1) + 0.22) * 1000) + 150);
      } catch { finish(); }
    }
    if (context.state === "running") schedule();
    else {
      // Call resume in the gesture; only schedule when the live context runs.
      // Bound the wait and cancel any late callback on exit/manual audio.
      completion.timer = setTimeout(finish, 650);
      context.resume().then(schedule, finish);
    }
  } catch { finish(); }
}
