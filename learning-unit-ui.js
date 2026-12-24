let learningOpen = false;
let replayLearningUnit = null;
let learningClock = null;
let learningAdvanceTimer;
let lastAutoSpokenIntro = null;

const unitCopy = {
  title: ["学习新词", "Learn new words"],
  cards: ["认识新词", "Meet the words"],
  first: ["第一轮练习", "First round"],
  practice: ["强化练习", "Reinforcement"],
  complete: ["学习单元完成", "Unit complete"],
  wordMeaning: ["看单词，选释义", "Choose the meaning"],
  meaningWord: ["选单词", "Choose the word"],
  listenWord: ["听发音，选单词", "Listen and choose the word"],
  listenMeaning: ["听发音，选释义", "Listen and choose the meaning"],
  listenCloze: ["听例句，补全句子", "Listen and complete the sentence"],
  listenExpression: ["听音，选出听到的表达", "Listen and choose what you hear"],
  replayExit: ["退出重新复习", "Exit review replay"],
  cloze: ["选出适合例句的词", "Complete the sentence"],
  next: ["继续", "Continue"],
  exit: ["退出并保存进度", "Exit and save progress"],
  play: ["播放发音", "Play pronunciation"],
  fallback: ["声音无法播放，已换题。", "Audio unavailable. The question has changed."],
  correct: ["✓ 答对了", "✓ Correct"],
  incorrect: ["再练一次", "Keep practising"],
  defer: ["暂时搁置", "Set aside for practice"],
  size: ["本组新词", "Words in this unit"],
  retries: ["本组待强化词", "Words revisited"],
  passed: ["已通过", "Passed"],
  pending: ["待强化", "Needs practice"],
  accuracy: ["答题正确率", "Answer accuracy"],
  duration: ["学习时长", "Study time"],
  attempts: ["总答题次数", "Total answers"],
  difficult: ["困难词汇", "Difficult words"],
  noDifficult: ["这一组没有困难词。", "No difficult words in this unit."],
  noQuestion: ["这张卡可用的题型不足，可以暂时搁置。", "This card has too few available question types. You can set it aside."],
  resume: ["继续学习单元", "Resume learning unit"],
  start: ["开始学习", "Start learning"],
  strengthen: ["练习待强化词", "Practise set-aside words"],
  done: ["返回学习首页", "Back to study"],
  review: ["开始复习", "Start review"]
};

function unitText(key, locale = state.meaningLocale) {
  return unitCopy[key][locale === "en" ? 1 : 0];
}

function germanG1V13Suffix(current = state) {
  return current.language === "de" && germanG1V13Active ? germanG1V13ScopeSuffix : "";
}
function reviewScope(current = state) {
  const language = current.language;
  return "review/" + language + "/" + current.levels[language] + germanG1V13Suffix(current);
}
let frBoundReviewKey = null;
function frVersionedReviewKey(current=state){
  return "review-v2/fr/"+current.levels.fr;
}
function frChooseReviewKey(current=state){
  const old=reviewScope(current), scoped=current.learningSessions[old];
  if(scoped&&scoped.phase!=="complete")return old;
  if(!scoped){const legacy=legacyReviewCheckpoint(current),ids=legacyReviewIds(legacy,current);if(ids.some(id=>legacy.records[id]?.status==="pending")||ids.includes(legacy?.current?.cardId))return old;}
  return frVersionedReviewKey(current);
}
function learningScope() {
  const language = state.language;
  const level = state.levels[language];
  if (page === "review") return language==="fr"?([reviewScope(),frVersionedReviewKey()].includes(frBoundReviewKey)?frBoundReviewKey:frChooseReviewKey()):reviewScope();
  return [language, level].join("/") + germanG1V13Suffix();
}

function activeLearningUnit() {
  return replayLearningUnit ?? state.learningSessions[learningScope()];
}

function learningCardFor(id, unit = learningOpen ? activeLearningUnit() : null) {
  const raw=builtInById.get(id) ?? state.custom.find(card => card.id === id);
  const target=unit?.frV2Content?.[id];
  const canonical=target&&frLegacyApprovedAliases[id]?.id===target&&builtInById.get(target);
  return raw&&canonical?{...canonical,id:raw.id,level:raw.level,frDictionaryTarget:target}:raw;
}

function learningPool() {
  return [...builtIn, ...state.custom].filter(card => card.language === state.language && canStudy(card) &&
    (page !== "review" || reviewCardInScope(card)));
}

function legacyReviewCheckpoint(current = state) {
  return current.language !== "de" ? current.learningSessions["review/" + current.language] : null;
}

function legacyReviewIds(unit, current = state) {
  if (!unit?.review || unit.phase === "complete") return [];
  return unit.ids.filter(id => {
    const card = learningCardFor(id,null);
    return reviewCardInScope(card, current) &&
      (unit.records[id]?.status !== "pending" || reviewStillDue(card, current.history));
  });
}

// Preserve the original v1.2 checkpoints as backups. Recover only unfinished
// records for the new level, so a moved card never appears in an old deck.
// Passed cards remain represented by their stable history IDs; due review
// records keep their progress. New questions are prepared from the new pool.
function germanG1V13CheckpointRecords(review, current = state) {
  const found = new Map();
  if (!germanG1V13Suffix(current)) return found;
  const level = current.levels.de;
  for (const oldLevel of [level, ...courseLevels.de.filter(other => other !== level)]) {
    const unit = current.learningSessions[(review ? "review/" : "") + "de/" + oldLevel];
    if (!unit || Boolean(unit.review) !== review || unit.phase === "complete" || !Array.isArray(unit.ids)) continue;
    for (const id of unit.ids) {
      const card = learningCardFor(id), record = unit.records?.[id];
      if (!card || card.language !== "de" || card.level !== level || !canStudy(card) ||
          record?.status !== "pending" || !Array.isArray(record.streak) ||
          !Number.isSafeInteger(record.attempts) || !Number.isSafeInteger(record.errors) ||
          (review ? !reviewStillDue(card, current.history) : Boolean(current.history[id]))) continue;
      if (found.has(id) && found.get(id).record.attempts >= record.attempts) continue;
      found.set(id, {card, record, unit});
    }
  }
  return found;
}
function hasGermanG1V13Checkpoint(review, current = state) {
  return germanG1V13CheckpointRecords(review, current).size > 0;
}
function recoverGermanG1V13Checkpoint(review, current) {
  const found = germanG1V13CheckpointRecords(review, current);
  if (!found.size) return null;
  const values = [...found.values()];
  const unit = { ...makeLearningUnit(values.map(value => value.card), MokaLocale.get(), Date.now()),
    review, retry: !review && values.some(value => value.unit.retry), recoveredG1V13: true };
  unit.attempts = values.reduce((n, value) => n + value.record.attempts, 0);
  unit.correct = values.reduce((n, value) => n + Math.max(0, value.record.attempts - value.record.errors), 0);
  unit.elapsedMs = Math.round(values.reduce((n, value) => n + (value.unit.elapsedMs || 0) / value.unit.ids.length, 0));
  unit.records = Object.fromEntries([...found].map(([id, value]) => {
    const record = structuredClone(value.record);
    if (record.readyAt > 0) record.readyAt = unit.attempts + Math.max(0, record.readyAt - value.unit.attempts);
    return [id, record];
  }));
  if (review) {
    unit.phase = "first";
    unit.queue = [...unit.ids];
    loadNextUnitQuestion(unit);
  }
  return unit;
}
function hasReviewCheckpoint() {
  const scoped = state.learningSessions[reviewScope()];
  if(state.language==="fr"){const v2=state.learningSessions[frVersionedReviewKey()];if(v2&&v2.phase!=="complete")return true;}
  if (scoped) return scoped.phase !== "complete";
  if (hasGermanG1V13Checkpoint(true)) return true;
  const legacy = legacyReviewCheckpoint();
  const ids = legacyReviewIds(legacy);
  return ids.some(id => legacy.records[id]?.status === "pending") || ids.includes(legacy?.current?.cardId);
}

function recoverReviewCheckpoint(current) {
  const legacy = legacyReviewCheckpoint(current);
  const ids = legacyReviewIds(legacy, current);
  if (!ids.some(id => legacy.records[id]?.status === "pending") &&
      !ids.includes(legacy?.current?.cardId)) return null;

  // Copy this level's checkpoint only; the original mixed session stays as a
  // backup, so another level can restore its own pending answers later.
  const unit = structuredClone(legacy);
  unit.id = legacy.id + "/" + current.levels[current.language];
  unit.ids = ids;
  unit.records = Object.fromEntries(ids.map(id => [id, unit.records[id]]));
  unit.attempts = ids.reduce((n, id) => n + (unit.records[id].attempts || 0), 0);
  unit.correct = ids.reduce((n, id) => n + Math.max(0,
    (unit.records[id].attempts || 0) - (unit.records[id].errors || 0)), 0);
  unit.elapsedMs = Math.round((legacy.elapsedMs || 0) * ids.length / legacy.ids.length);
  for (const record of Object.values(unit.records)) {
    if (record.readyAt > 0) record.readyAt = unit.attempts + Math.max(0, record.readyAt - legacy.attempts);
  }
  unit.queue = unit.queue.filter(id => ids.includes(id) && unit.records[id].status === "pending");
  if (unit.current && ids.includes(unit.current.cardId)) {
    // An unanswered question may have old out-of-level distractors.
    if (!unit.feedback) unit.current.choiceRev = 0;
  } else {
    if (!unit.queue.length) {
      unit.phase = "practice";
      unit.queue = ids.filter(id => unit.records[id].status === "pending");
    }
    loadNextUnitQuestion(unit);
  }
  return unit;
}

function resetLearningView() {
  clearTimeout(learningAdvanceTimer);
  lastAutoSpokenIntro = null;
  replayLearningUnit = null;
  frBoundReviewKey = null;
  learningOpen = false;
  learningClock = null;
}

function mutateLearningUnit(change, expected = activeLearningUnit(), show = true) {
  if (replayLearningUnit) {
    // Replay is session-only. No history, due dates, sync or ordinary resume data.
    if (replayLearningUnit.id !== expected?.id || replayLearningUnit.revision !== expected?.revision) return false;
    const copy = structuredClone(replayLearningUnit);
    copy.elapsedMs += learningClock === null ? 0 : Math.max(0, Date.now() - learningClock);
    const updated = change(copy, null);
    if (!updated) return false;
    updated.revision++;
    replayLearningUnit = updated;
    learningClock = document.hidden || updated.phase === "complete" ? null : Date.now();
    if (show) render();
    return true;
  }
  let changed = false;
  let updatedState;
  const key = learningScope();
  const elapsed = learningClock === null ? 0 : Math.max(0, Date.now() - learningClock);
  const update = current => {
    const saved = current.learningSessions[key];
    if (saved?.id !== expected?.id || saved?.revision !== expected?.revision) return current;
    // Keep the committed state immutable if another tab has already advanced it.
    const unit = saved ? structuredClone(saved) : null;
    if (unit) unit.elapsedMs += elapsed;
    const updated = change(unit, current);
    if (!updated) return current;
    updated.revision++;
    current.learningSessions = { ...current.learningSessions, [key]: updated };
    changed = true;
    updatedState = current;
    return current;
  };
  if (!persistStudyState(update)) state = updatedState ?? update(state);
  learningClock = learningOpen && !document.hidden && activeLearningUnit()?.phase !== "complete" ? Date.now() : null;
  if (show) render();
  return changed;
}

function completedSharedReview(unit, question = unit?.current) {
  const card = question && learningCardFor(question.cardId,unit);
  return Boolean(unit?.review && !unit.replay && card && state.history[card.id] &&
    (isBeginnerReviewCard(card)||Boolean(unit.frV2Content?.[card.id])) && !reviewStillDue(card));
}

function localizedLearningUnit() {
  const locale = MokaLocale.get();
  // Rebuild only unanswered questions made by the old option picker, or
  // untranslated meaning questions. Never touch completed answers or progress.
  const meanings = ["wordMeaning", "meaningWord", "listenMeaning"];
  const refresh = (unit, question) => question && !question.unavailable && !unit.feedback &&
    (frenchG2Unavailable(learningCardFor(question.cardId,unit)) || question.choiceRev !== quizChoiceRevisionFor(learningCardFor(question.cardId,unit)) || (unit.locale !== locale && meanings.includes(question.mode)));
  for (let attempt = 0; attempt < 2; attempt++) {
    const saved = activeLearningUnit();
    const finishedElsewhere = saved && !saved.feedback && saved.current &&
      saved.records[saved.current.cardId]?.status === "pending" && completedSharedReview(saved);
    if (!saved || (saved.locale === locale && !refresh(saved, saved.current) && !finishedElsewhere)) return saved;
    if (mutateLearningUnit(unit => {
      const question = unit.current;
      if (finishedElsewhere && unit.records[question.cardId]?.status === "pending") {
        unit.locale = locale;
        unit.records[question.cardId].status = "passed";
        if (!unit.queue.length && unit.phase === "first") {
          unit.phase = "practice";
          unit.queue = unit.ids.filter(id => unit.records[id].status === "pending");
        }
        loadNextUnitQuestion(unit);
        return unit;
      }
      const rebuild = refresh(unit, question);
      unit.locale = locale;
      if (!rebuild) return unit;
      const card = learningCardFor(question.cardId,unit);
      const pool = learningPool();
      const audio = Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
      const mode = question.mode === "listenCloze" ? "cloze" : question.mode;
      const sameMode = card && !card.quickAdd && (!listeningModes.has(question.mode) || audio) && learningQuestion(mode, card, pool, locale, undefined, card.independentSpanishB2 ? question.mode : mode);
      unit.serial = Math.max(unit.serial ?? 0, question.serial ?? 0);
      if (sameMode) {
        unit.current = { ...sameMode, mode: question.mode, serial: ++unit.serial,
          played: question.played, fallback: question.fallback };
      } else if (!card || !setLearningQuestion(unit, card, pool, audio, question.fallback)) {
        unit.current = { cardId: question.cardId, serial: ++unit.serial, unavailable: true };
      }
      return unit;
    }, saved, false)) break;
  }
  return activeLearningUnit();
}

function frProjectedReviewCards(cards,current=state){
  return current.language==="fr"?cards.map(c=>frLegacyDictionary.project(c,current)):cards;
}
function frPinReview(cards){
  const map=Object.fromEntries(cards.filter(c=>c.frDictionaryTarget).map(c=>[c.id,c.frDictionaryTarget]));
  return Object.keys(map).length?{frV2Content:map}:{};
}
function openReplayReview(cards) {
  if (!cards.length) return;
  pauseLearningUnit();
  stopStudySounds();
  page = "review";
  learningOpen = true;
  learningClock = document.hidden ? null : Date.now();
  cards=frProjectedReviewCards(cards);
  const unit = { ...makeLearningUnit(cards, MokaLocale.get(), Date.now()), ...frPinReview(cards), review: true, replay: true,
    phase: "first", queue: cards.map(card => card.id) };
  replayLearningUnit = unit;
  loadNextUnitQuestion(unit);
  render();
  window.scrollTo(0, 0);
}

function openLearningUnit(cards, retry = false, review = false) {
  stopStudySounds();
  page = review ? "review" : "today";
  if(review&&state.language==="fr")frBoundReviewKey=frChooseReviewKey();
  const existing = activeLearningUnit();
  if (!existing && !cards.length && !(review && hasReviewCheckpoint()) && !hasGermanG1V13Checkpoint(review)) return;
  if (existing?.phase === "complete" && !cards.length) return;
  learningOpen = true;
  learningClock = document.hidden ? null : Date.now();
  if (existing && existing.phase !== "complete") {
    render();
  } else {
    mutateLearningUnit((_, current) => {
      const recovered = !existing ? recoverGermanG1V13Checkpoint(review, current) ||
        (review && (current.language!=="fr"||frBoundReviewKey===reviewScope(current)) ? recoverReviewCheckpoint(current) : null) : null;
      if (recovered) return recovered;
      const projected=review&&current.language==="fr"&&frBoundReviewKey===frVersionedReviewKey(current)?frProjectedReviewCards(cards,current):cards;
      const unit = { ...makeLearningUnit(projected, MokaLocale.get(), Date.now()), ...frPinReview(projected), retry, review };
      if (review) {
        unit.phase = "first";
        unit.queue = [...unit.ids];
        loadNextUnitQuestion(unit);
      }
      return unit;
    });
  }
  window.scrollTo(0, 0);
}

function pauseLearningUnit() {
  if (learningOpen && learningClock !== null && activeLearningUnit()?.phase !== "complete") {
    mutateLearningUnit(unit => unit, activeLearningUnit(), false);
  }
  resetLearningView();
}

function loadNextUnitQuestion(unit) {
  let id = nextLearningCard(unit);
  while (id && completedSharedReview(unit, {cardId:id})) {
    if (unit.records[id]?.status === "pending") unit.records[id].status = "passed";
    id = nextLearningCard(unit);
  }
  if (!id && unit.review && unit.phase === "first") {
    unit.phase = "practice";
    unit.queue = unit.ids.filter(cardId => unit.records[cardId].status === "pending");
    id = nextLearningCard(unit);
    while (id && completedSharedReview(unit, {cardId:id})) {
      if (unit.records[id]?.status === "pending") unit.records[id].status = "passed";
      id = nextLearningCard(unit);
    }
  }
  unit.feedback = null;
  unit.current = null;
  if (!id) {
    unit.phase = "complete";
    return;
  }
  const card = learningCardFor(id,unit);
  if (!card || !setLearningQuestion(unit, card, learningPool(), Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance))) {
    unit.current = { cardId: id, serial: ++unit.serial, unavailable: true };
  }
}

function advanceLearningUnit(defer = false, auto = false) {
  clearTimeout(learningAdvanceTimer);
  stopStudySounds();
  const updated = mutateLearningUnit((unit, current) => {
    if (!unit || unit.phase === "complete") return null;
    if (unit.phase === "cards") {
      if (++unit.index < unit.ids.length) return unit;
      unit.phase = "first";
      unit.queue = [...unit.ids];
    } else {
      const record = unit.records[unit.current.cardId];
      if (!unit.feedback && !unit.current.unavailable) return null;
      if (auto && (unit.feedback?.autoAt == null || unit.feedback.autoAt > Date.now())) return null;
      if (defer && record.status === "pending") {
        if (!unit.current.unavailable && (unit.phase === "first" || unit.feedback?.correct ||
            record.errors < learningRules.deferAfterErrors)) return null;
        record.status = "deferred";
        if (!unit.review) current.learningPending = { ...current.learningPending, [unit.current.cardId]: true };
      }
      if (unit.phase === "practice" && record.status === "pending") unit.queue.push(unit.current.cardId);
      if (unit.phase === "first" && !unit.queue.length) {
        unit.phase = "practice";
        unit.queue = unit.ids.filter(id => unit.records[id].status === "pending");
      }
    }
    loadNextUnitQuestion(unit);
    return unit;
  });
  if (updated) {
    if (activeLearningUnit()?.phase === "complete") playNotes([523, 659, 784, 1047, 1319]);
    view.querySelector(".unit-heading, .unit-report h1")?.focus({ preventScroll: true });
    if (!auto) window.scrollTo(0, 0);
  }
}

function submitLearningChoice(serial, index) {
  let passed = false;
  const changed = mutateLearningUnit((unit, current) => {
    if (unit?.locale !== MokaLocale.get() || unit?.current?.serial !== serial || !Number.isInteger(index) || index < 0 ||
        frenchG2Unavailable(learningCardFor(unit?.current?.cardId,unit)) ||
        !applyLearningAnswer(unit, unit.current.options?.[index], Date.now())) return null;
    const id = unit.current.cardId;
    if (unit.records[id].status === "passed" && !unit.replay) {
      if (unit.review) {
        const previous = current.history[id];
        const now = new Date();
        const day = dayKey(now);
        if (needsConsolidation(previous, day)) {
          current.history[id] = { ...previous, consolidatedOn: day };
        } else if (isDue(previous, day, now.getTime())) {
          const step = unit.records[id].errors ? 0 : Math.min(previous.step + 1, intervals.length - 1);
          current.history[id] = { ...previous, step, due: reviewDate(now, step), reviewedAt: now.getTime() };
        }
      } else if (!current.history[id]) current.history = { ...current.history, [id]: newStudyEntry(new Date()) };
      if (current.learningPending[id]) current.learningPending = { ...current.learningPending, [id]: false };
      passed = true;
    }
    return unit;
  });
  if (!changed) return;
  if (passed) globalThis.scheduleProgressSync?.();
  const unit = activeLearningUnit();
  const card = learningCardFor(unit.current.cardId,unit);
  const audioButton = unit.feedback?.autoAt === null && card
    ? view.querySelector(".unit-feedback [data-say]") : null;
  playAnswerFeedback(unit.feedback.correct, card, false, audioButton);
  if (audioButton) view.querySelector("[data-unit-feedback]")?.focus({ preventScroll: true });
}

function playLearningQuestion(button) {
  const before = activeLearningUnit();
  const question = before?.current;
  if (!question || before.feedback || !listeningModes.has(question.mode)) return;
  const card = learningCardFor(question.cardId,before);
  if (!card || frenchG2Unavailable(card)) return;
  const accountKey = activeStorageKey;
  function changeAudio(result) {
    if (!learningOpen || accountKey !== activeStorageKey) return;
    if (activeLearningUnit()?.id !== before.id || activeLearningUnit()?.current?.serial !== question.serial) return;
    const changed = mutateLearningUnit(unit => {
      if (!unit || unit.feedback) return null;
      if (result === "played") {
        if (unit.current.played) return null;
        unit.current.played = true;
      } else {
        if (unit.current.played) return null;
        unit.records[card.id].audioUnavailable = true;
        if (!setLearningQuestion(unit, card, learningPool(), false, true)) {
          unit.current = { cardId: card.id, serial: ++unit.serial, unavailable: true, fallback: true };
        }
      }
      return unit;
    }, activeLearningUnit(), false);
    if (changed) {
      render();
      if (result === "failed") view.querySelector(".unit-heading")?.focus({ preventScroll: true });
      else view.querySelector("[data-unit-play]")?.focus({ preventScroll: true });
    }
  }
  const text = question.mode === "listenCloze"
    ? (card.language === "fr" ? stripFrenchSpeaker(fullSentence(card)) : fullSentence(card))
    : card.term;
  speakText(cardSpeechText(card, text), card.language, button, 0.9, {
    onPlayed: () => changeAudio("played"),
    onFailure: () => changeAudio("failed")
  });
}

// A speaker label alone gives no clue. Keep the saved answer and scoring intact.
function stripFrenchSpeaker(text) {
  return text.replace(/^\s*Anna\s*[:：]\s*/iu, "");
}

function frenchTextCue(card, locale) {
  if (card.language !== "fr") return null;
  const en = locale === "en";
  const translation = en ? verifiedEnglish(card.exampleEn) || learningMeaning(card, "en") : card.exampleZh || card.zh;
  if (!translation) return null;
  const whole = /^(?:[\p{L} .’-]+[:：]\s*)?___[.!?… ]*$/u.test(card.sentence.trim());
  const title = whole
    ? (en ? "Choose the French expression" : "根据意思选出法语表达")
    : (en ? "Use the translation to fill the gap" : "根据句意补全法语句子");
  const lang = en ? "en" : "zh-CN";
  const html = '<p class="prompt' + (whole ? '' : ' prompt-translation') + '" lang="' + lang + '">' + escapeHtml(stripFrenchSpeaker(translation)) + '</p>'
    + (whole ? "" : '<p class="prompt prompt-target" lang="fr">' + escapeHtml(stripFrenchSpeaker(card.sentence)) + '</p>');
  return { title, html };
}

function playNewCardOnce(unit, card) {
  if (unit.phase !== "cards" || unit.retry || unit.review || !card || frenchG2Unavailable(card) || document.hidden) return;
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  const key = JSON.stringify([unit.id, unit.index, card.id]);
  if (key === lastAutoSpokenIntro) return;
  const button = view.querySelector(".unit-card button[data-say]");
  if (!button || button.dataset.say !== card.id) return;
  // Initial and next render synchronously from the study button, preserving
  // the user gesture on browsers that require one to start speech.
  lastAutoSpokenIntro = key;
  speak(card, false, button);
}

function renderLearningUnit(unit) {
  clearTimeout(learningAdvanceTimer);
  const locale = MokaLocale.get();
  const t = key => unitText(key, locale);
  const total = unit.ids.length;
  const passed = unit.ids.filter(id => unit.records[id].status === "passed").length;
  const deferred = unit.ids.filter(id => unit.records[id].status === "deferred").length;
  const percent = unitPercent(unit);
  const progress = `<div class="session-progress">
    <button type="button" class="exit-session" data-unit="exit" aria-label="${t(unit.replay ? "replayExit" : "exit")}">×</button>
    <div class="progress-center"><p>${percent}%</p>
      <div class="progress-track" style="--progress:${percent}%">
        <progress max="100" value="${percent}" aria-label="${t("passed")}"></progress>
        <img src="assets/moka-mascot.png" alt="" class="progress-sticker">
      </div>
    </div></div>`;
  const button = (action, label, style = "") => `<button type="button" class="wide ${style}" data-unit="${action}">${t(label)}</button>`;
  if (unit.phase === "complete") {
    const difficult = unit.ids.filter(id => unit.records[id].errors >= 2 || unit.records[id].status === "deferred")
      .sort((a, b) => unit.records[b].errors - unit.records[a].errors);
    const minutes = Math.floor(unit.elapsedMs / 60000);
    const seconds = Math.floor(unit.elapsedMs / 1000) % 60;
    const accuracy = unit.attempts ? `${Math.round(100 * unit.correct / unit.attempts)}%` : "—";
    const stats = [[unit.retry ? "retries" : "size", total], ["passed", passed], ["pending", deferred],
      ["accuracy", accuracy], ["duration", `${minutes}:${String(seconds).padStart(2, "0")}`], ["attempts", unit.attempts]];
    view.innerHTML = `<section class="card hero unit-report"><div class="celebrate"><span aria-hidden="true">✦　★　✦</span>
      <img src="assets/moka-mascot.png" alt="" width="140" height="140">
      <h1 tabindex="-1">Bravo!</h1>
      <p>${unit.replay ? (locale === "en" ? "Review replay complete" : "重新复习完成") : unit.review ? (locale === "en" ? "Review complete" : "本轮复习完成") : t("complete")} · ${percent}%</p></div>
      <dl class="unit-stats">${stats.map(([key, value]) => `<div><dt>${key === "size" && unit.review ? (locale === "en" ? "Review words" : "本轮复习") : t(key)}</dt><dd>${value}</dd></div>`).join("")}</dl>
      <h2>${t("difficult")}</h2>${difficult.length ? `<ul>${difficult.map(id => `<li>${escapeHtml(learningCardFor(id,unit)?.term ?? id)}</li>`).join("")}</ul>`
        : `<p class="muted">${t("noDifficult")}</p>`}
      ${passed && !unit.review ? `<button type="button" class="primary wide" data-study="review">${t("review")}</button>` : ""}
      ${unit.review ? '<button class="wide" data-page="review">返回复习 · Back</button>' : button("exit", "done")}</section>`;
    return;
  }
  const card = learningCardFor(unit.phase === "cards" ? unit.ids[unit.index] : unit.current?.cardId,unit);
  const question = unit.current;
  const result = unit.feedback;
  let content;
  if (unit.phase === "cards") {
    content = `<h1 class="unit-intro">${t("cards")} · ${unit.index + 1} / ${total}</h1>${card && frenchG2Unavailable(card)
      ? `<p role="status">${uiText("此词卡暂不出题，已保留原记录。", "This card is paused; previous progress is retained.")}</p>`
      : card ? feedback(card, true, locale) : ""}
      ${button("next", "next", "primary")}`;
  } else if (question.unavailable) {
    content = `<p role="status">${t("noQuestion")}</p>${card && !frenchG2Unavailable(card) ? feedback(card, true, locale) : ""}
      ${button("defer", "defer")}`;
  } else if (result) {
    const status = `<p role="status" tabindex="-1" data-unit-feedback class="answer-result ${result.correct ? "answer-success" : "answer-error"}">
      ${t(result.correct ? "correct" : "incorrect")}</p>`;
    content = result.autoAt !== null ? status : `<div class="unit-feedback">${status}
      ${card && !frenchG2Unavailable(card) ? feedback(card, true, locale) : ""}</div>${button("next", "next", "primary")}
      ${unit.phase === "practice" && !result.correct && unit.records[card.id].errors >= learningRules.deferAfterErrors
        ? button("defer", "defer") : ""}`;
    if (result.autoAt !== null && !document.hidden) {
      const id = unit.id;
      const serial = question.serial;
      const advanceWhenReady = () => {
        const current = activeLearningUnit();
        if (!learningOpen || document.hidden || current?.id !== id || current.current?.serial !== serial) return;
        // Persistence/render or context resume may consume part of the 500ms.
        // Do not truncate this bounded cue; ordinary 500ms pacing is unchanged.
        if (feedbackToneCompletion) {
          learningAdvanceTimer = setTimeout(advanceWhenReady, 25);
          return;
        }
        advanceLearningUnit(false, true);
      };
      learningAdvanceTimer = setTimeout(advanceWhenReady, Math.max(0, result.autoAt - Date.now()));
    }
  } else {
    const cue = question.mode === "cloze" && !card.quickAdd && frenchTextCue(card, locale);
    const listeningPrompt = typeof question.prompt === "string" ? stripFrenchSpeaker(question.prompt) : "";
    const onlyExpression = /^(?:[\p{L} .’'-]+[:：]\s*)?___[\p{P}\s]*$/u.test(listeningPrompt.trim());
    const realGap = question.mode === "listenCloze" && listeningPrompt.includes("___") && !onlyExpression &&
      /\p{L}/u.test(listeningPrompt.replace(/___/gu, ""));
    const titleMode = question.mode === "listenCloze" && !realGap ? "listenExpression" : question.mode;
    const audioGap = realGap && question.played ? listeningPrompt : "";
    const listening = listeningModes.has(question.mode);
    const meaningChoice = ["wordMeaning", "listenMeaning"].includes(question.mode);
    const meaningLang = quizMeaningLanguage(card, locale);
    const hint = card.quickAdd ? (locale === "en" && verifiedEnglish(card.exampleEn) ? card.exampleEn : card.exampleZh || verifiedEnglish(card.exampleEn))
      : locale === "en" ? verifiedEnglish(card.exampleEn) || "English hint not yet available." : card.exampleZh;
    const hintLang = card.quickAdd && hint ? (hint === card.exampleZh ? "zh-CN" : "en") : meaningLang;
    content = `<h1 class="unit-heading" tabindex="-1">${cue ? cue.title : t(titleMode)}</h1>
      ${question.fallback ? `<p class="muted" role="status">${t("fallback")}</p>` : ""}
      ${cue ? cue.html : listening ? `<div class="play-prompt"><button type="button" class="play-button" data-unit-play aria-label="${t("play")}"><span aria-hidden="true">▶</span></button></div>`
        : `<p class="prompt" lang="${question.mode === "meaningWord" ? meaningLang : card.language}">${escapeHtml(question.prompt)}</p>`}
      ${audioGap ? `<p class="prompt">${escapeHtml(audioGap)}</p>` : ""}
      ${!cue && ["cloze", "listenCloze"].includes(question.mode) && (!card.quickAdd || hint) ? `<details class="unit-hint"><summary>💡 ${locale === "en" ? "Hint" : "提示"}</summary><p lang="${hintLang}">${escapeHtml(hint)}</p></details>` : ""}
      ${!listening || question.played ? `<div class="choices">${question.options.map((option, index) => `<button type="button" data-unit-choice="${index}" data-unit-serial="${question.serial}"
        lang="${meaningChoice ? meaningLang : card.language}">${escapeHtml(option)}</button>`).join("")}</div>` : ""}`;
  }
  view.innerHTML = `<section class="card learning-card unit-card${unit.review ? " review-unit" : ""}" aria-label="${t("title")}">${progress}${content}</section>`;
  playNewCardOnce(unit, card);
}
