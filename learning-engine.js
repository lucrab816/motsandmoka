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
function learningMeaning(card, locale) {
  return locale === "en" ? verifiedEnglish(card.en) : (card.zh || "");
}

function learningCloze(card) {
  if (typeof card.sentence !== "string" || card.sentence.split("___").length !== 2) return null;
  const answer = card.clozeAnswer || fullSentence(card).slice(
    card.sentence.indexOf("___"), fullSentence(card).length - card.sentence.split("___")[1].length
  );
  return answer.trim() ? { prompt: card.sentence, answer } : null;
}

function learningQuestion(mode, card, pool, locale) {
  const meaning = item => learningMeaning(item, locale);
  const wantsMeaning = mode === "wordMeaning" || mode === "listenMeaning";
  const optionText = mode === "cloze" ? item => learningCloze(item)?.answer || item.term
    : wantsMeaning ? meaning : item => item.term;
  const cloze = mode === "cloze" && learningCloze(card);
  if (mode === "cloze" && !cloze) return null;
  const answer = cloze ? cloze.answer : optionText(card);
  if (!answer?.trim()) return null;

  const pos = normalizedPos(card.pos);
  const rank = item => {
    const distance = Math.abs(levels.indexOf(item.level) - levels.indexOf(card.level));
    return distance + (pos && normalizedPos(item.pos) !== pos ? levels.length : 0);
  };
  const same = (left, right) => learningTextKey(left || "") === learningTextKey(right || "");
  const risk = card.independentB1R2 ? frenchB1RiskOptions[card.id] : null;
  const cohort = pool.filter(item => Boolean(item.independentA1V4) === Boolean(card.independentA1V4) &&
      Boolean(item.independentA2V03) === Boolean(card.independentA2V03) &&
      Boolean(item.independentB1R2) === Boolean(card.independentB1R2));
  if (cloze && risk) {
    const reviewed = risk.cloze.map(id => cohort.find(item => item.id === id));
    if (reviewed.some(item => !item || risk.blocked.includes(item.id))) return null;
    const options = [answer, ...reviewed.map(optionText)];
    if (options.some(value => !value?.trim()) ||
        new Set(options.map(learningTextKey)).size !== learningRules.optionCount) return null;
    return { cardId: card.id, mode, prompt: cloze.prompt, answer, options: shuffle(options), played: false };
  }
  const rows = shuffle(cohort)
    .sort((a, b) => rank(a) - rank(b));
  const options = [answer];
  const prompt = mode === "wordMeaning" ? card.term : mode === "meaningWord" ? meaning(card) : cloze?.prompt ?? "";
  if (mode === "meaningWord" && !prompt.trim()) return null;
  // Homographs and matching glosses can make another option defensible.
  const twins = new Set([learningTextKey(answer)]);
  const targetLemma = card.lemma || card.term;
  for (const other of rows) {
    if (risk?.blocked.includes(other.id) || same(other.term, card.term) || same(other.lemma || other.term, targetLemma) ||
        same(other.zh, card.zh) || same(other.en, card.en) ||
        (cloze && same(other.sentence, card.sentence))) {
      twins.add(learningTextKey(optionText(other) || ""));
    }
  }
  for (const other of rows) {
    const value = optionText(other);
    if (!value?.trim()) continue;
    const key = learningTextKey(value);
    if (cloze && card.language === "fr" && pos === "verb") {
      const target = learningTextKey(answer);
      // Keep conjugated prompts distinct from infinitive options and near-identical starts.
      if (target !== learningTextKey(targetLemma) && normalizedPos(other.pos) === "verb" &&
          key === learningTextKey(other.lemma || other.term)) continue;
      if (target.length >= 5 && key.startsWith(target.slice(0, 3))) continue;
    }
    if (twins.has(key) || (prompt && (mode === "meaningWord" || wantsMeaning) && same(value, prompt))) continue;
    twins.add(key);
    options.push(value);
    if (options.length === learningRules.optionCount) break;
  }
  if (options.length < (card.independentB1R2 ? learningRules.optionCount : 2)) return null;
  return { cardId: card.id, mode, prompt, answer, options: shuffle(options), played: false };
}

function setLearningQuestion(unit, card, pool, hasAudio, fallback = false) {
  const record = unit.records[card.id];
  if (!hasAudio) record.audioUnavailable = true;
  const preferred = shuffle(learningModes.filter(mode => !record.audioUnavailable || !listeningModes.has(mode)));
  const needsListening = !record.audioUnavailable && record.streak.length >= learningRules.correctInARow - 1 &&
    !record.streak.some(mode => listeningModes.has(mode));
  const rank = mode => Number(record.streak.includes(mode)) * 4 + Number(mode === record.lastMode) * 2 +
    Number(needsListening && !listeningModes.has(mode)) * 8;
  const slot = unit.ids.indexOf(card.id) % 2;
  if (record.streak.length !== slot && learningCloze(card) && !record.audioUnavailable) {
    preferred.splice(preferred.indexOf("cloze"), 1);
  }
  preferred.sort((a, b) => rank(a) - rank(b));
  if (record.audioUnavailable && !learningCloze(card) && learningRules.distinctModes > 2) return false;
  // Reserve one of the normal three answers for a cloze, alternating its presentation.
  if (record.streak.length === slot && learningCloze(card) && (!needsListening || unit.listenNext) &&
      !record.streak.includes("cloze") && !record.streak.includes("listenCloze")) {
    preferred.unshift("cloze");
  }
  for (const mode of preferred) {
    const question = learningQuestion(mode, card, pool, unit.locale);
    if (question) {
      if (mode === "cloze") {
        if (unit.listenNext && !record.audioUnavailable) question.mode = "listenCloze";
        unit.listenNext = !unit.listenNext;
      }
      unit.current = { ...question, serial: ++unit.serial, fallback };
      return true;
    }
  }
  return false;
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
        new Set(record.streak).size >= learningRules.distinctModes &&
        (record.audioUnavailable || record.streak.some(mode => listeningModes.has(mode)))) {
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

function stopFeedbackTone() {
  for (const gain of feedbackToneGains) gain.disconnect();
  feedbackToneGains.clear();
}

function playResultTone(correct) {
  playNotes(correct ? [659, 988] : [410, 260], !correct);
}

function playNotes(notes, descending = false) {
  // Retain the original effect level, but never start an effect over system speech.
  if (activeSpeech) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    stopFeedbackTone();
    feedbackAudio ??= new Audio();
    const context = feedbackAudio;
    if (context.state === "suspended") context.resume().catch(() => {});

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
      };
      oscillator.start(start);
      oscillator.stop(start + 0.22);
    });
  } catch {
    // Sound is optional on devices with restricted audio playback.
  }
}
