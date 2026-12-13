"""Check the Learning Engine preview or validate new vocabulary JSON.

Usage:
    python3 scripts/check-learning-engine.py
    python3 scripts/check-learning-engine.py --audit docs/pos-backfill.csv
    python3 scripts/check-learning-engine.py --new-cards path/to/cards.json
"""
import argparse
import csv
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
JSC = Path("/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc")
MOCK = """
const listeners = {};
const timers = new Map(), storage = new Map(), elements = new Map();
let timerId = 0, clock = 1765500000000, syncs = 0, speechMode = "ok";
Date.now = () => clock;
const el = () => ({ innerHTML: "", addEventListener() {}, insertAdjacentHTML() {},
  append() {}, setAttribute() {}, remove() {}, focus() {}, scrollIntoView() {},
  classList: { toggle() {} }, closest() {}, parentElement: { isConnected: true, after() {} },
  querySelector() { return null; } });
const document = { body: el(), hidden: false, createElement: el,
  getElementById() { return el(); },
  addEventListener(event, fn) { listeners[event] = fn; },
  querySelector(sel) { if (!elements.has(sel)) elements.set(sel, el()); return elements.get(sel); } };
const window = { addEventListener(event, fn) { listeners[event] = fn; }, scrollTo() {},
  SpeechSynthesisUtterance: function () {},
  speechSynthesis: { cancel() {}, getVoices() { return []; }, speak(speech) {
    if (speechMode === "fail") speech.onerror({ error: "voice-unavailable" });
    if (speechMode === "ok") { speech.onstart(); speech.onend(); }
  } } };
const SpeechSynthesisUtterance = window.SpeechSynthesisUtterance;
const crypto = { randomUUID: () => "unit-" + (++timerId) };
const localStorage = { getItem(key) { return storage.get(key) ?? null; },
  setItem(key, value) { storage.set(key, value); } };
globalThis.scheduleProgressSync = () => { syncs++; };
function setTimeout(fn, delay) { const id = ++timerId; timers.set(id, { fn, at: clock + delay }); return id; }
function clearTimeout(id) { timers.delete(id); }
function tick(ms) {
  clock += ms;
  for (const [id, timer] of [...timers]) {
    if (timers.has(id) && timer.at <= clock) { timers.delete(id); timer.fn(); }
  }
}
function structuredClone(item) { return JSON.parse(JSON.stringify(item)); }
function check(value, label) { if (!value) throw new Error(label); }
"""
TEST = """
checkingAccount = false;
function startTest(language, level, locale, count) {
  resetLearningView();
  storage.clear(); timers.clear();
  state = restoreStudyState({ setupComplete: true, language, levels: { [language]: level },
    meaningLocale: locale, dailyGoal: count });
  const { fresh } = selections();
  check(fresh.length === count, "adjustable size");
  openLearningUnit(fresh);
  return activeLearningUnit().ids;
}
function flipCards(ids) {
  for (const id of ids) {
    const unit = activeLearningUnit();
    check(unit.ids[unit.index] === id && unit.attempts === 0, "viewing is ungraded");
    check(view.innerHTML.includes(escapeHtml(learningCardFor(id).term)), "complete card rendered");
    advanceLearningUnit();
  }
}
function answer(correct) {
  const unit = activeLearningUnit(), q = unit.current;
  check(!q.unavailable, "valid question");
  check(q.options.length === 4 && new Set(q.options.map(learningTextKey)).size === 4, "four unique answers");
  if (listeningModes.has(q.mode) && !q.played) {
    check(!view.innerHTML.includes("data-unit-choice") && !view.innerHTML.includes("word-meta"), "no listening answer leak");
    playLearningQuestion(el());
  }
  const i = q.options.findIndex(option => (option === q.answer) === correct);
  submitLearningChoice(q.serial, i);
}
for (const [language, level] of [["it", "C1"], ["fr", "A2"], ["de", "C2"]]) {
  // The app now uses Chinese prompts; English remains on card details.
  for (const locale of ["zh"]) {
    const ids = startTest(language, level, locale, learningRules.unitSize);
    flipCards(ids);
    const variants = [];
    for (const id of ids) {
      if (activeLearningUnit().current.mode.endsWith("loze")) {
        variants.push(activeLearningUnit().current.mode);
        if (language === "fr" && activeLearningUnit().current.mode === "cloze") {
          const card = learningCardFor(id);
          check(view.innerHTML.includes(escapeHtml(locale === "en" ? card.exampleEn : card.exampleZh)), "visible translation");
        } else check(view.innerHTML.includes("unit-hint"), "cloze has hint");
      }
      check(activeLearningUnit().current.cardId === id, "first round covers all in original order");
      answer(true);
      check(activeLearningUnit().feedback.autoAt === null && view.innerHTML.includes("unit-feedback"), "first round always shows full card");
      advanceLearningUnit();
    }
    check(variants.join() === "cloze,listenCloze,cloze,listenCloze,cloze", "alternate cloze");
    while (activeLearningUnit().phase !== "complete") {
      const serial = activeLearningUnit().current.serial;
      answer(true);
      check(activeLearningUnit().current.serial === serial && activeLearningUnit().feedback?.autoAt !== null && !view.innerHTML.includes('class="unit-feedback"'), "later correct answers show brief feedback");
      tick(499);
      check(activeLearningUnit().current.serial === serial, "feedback before 500 ms");
      tick(1);
    }
    const result = activeLearningUnit();
    check(result.attempts === ids.length * 3 && result.correct === result.attempts, "three correctly answered prompts each");
    check(ids.every(id => state.history[id] && result.records[id].status === "passed" &&
      new Set(result.records[id].streak).size === 3 &&
      result.records[id].streak.some(mode => listeningModes.has(mode))), "pass requires variety and listening");
    check(selections().seenToday === ids.length && selections().pendingConsolidation.length === ids.length, "single introduction and existing review");
    check(view.innerHTML.includes(unitText("complete", locale)), "localized report rendered");
    print(language + " " + locale + " complete: " + result.attempts + " answers");
  }
}

const [retryId] = startTest("it", "A1", "zh", 1);
flipCards([retryId]);
answer(false);
check(activeLearningUnit().feedback.autoAt === null && view.innerHTML.includes("unit-feedback"), "first wrong shows a full card");
const checkpoint = activeLearningUnit();
pauseLearningUnit();
state = restoreStudyState(JSON.parse(localStorage.getItem(activeStorageKey)));
openLearningUnit([]);
check(activeLearningUnit().feedback.answer === checkpoint.feedback.answer && activeLearningUnit().attempts === 1,
  "restored current feedback and attempts after reload");
advanceLearningUnit();
for (let i = 0; i < 2; i++) {
  answer(false);
  check(activeLearningUnit().records[retryId].streak.length === 0, "wrong resets streak");
  if (!i) advanceLearningUnit();
}
check(view.innerHTML.includes('data-unit="defer"'), "repeated miss exposes set aside");
advanceLearningUnit(true);
check(activeLearningUnit().phase === "complete" && state.learningPending[retryId] && !state.history[retryId], "defer remains unlearned");
pauseLearningUnit();
check(!selections().fresh.some(card => card.id === retryId) &&
  selections().deferred.some(card => card.id === retryId), "separate deferred task");
openLearningUnit(selections().deferred, true);
flipCards([retryId]);
while (activeLearningUnit().phase !== "complete") {
  answer(true);
  if (activeLearningUnit().phase === "first") advanceLearningUnit();
  else tick(500);
}
check(state.history[retryId] && !state.learningPending[retryId], "successful retry enters history and clears pending");

const audioIds = startTest("it", "C2", "en", 3);
flipCards(audioIds);
speechMode = "fail";
let failed = 0;
while (activeLearningUnit().phase !== "complete") {
  const unit = activeLearningUnit();
  const q = unit.current;
  if (listeningModes.has(q.mode) && !q.played) {
    playLearningQuestion(el());
    check(activeLearningUnit().attempts === unit.attempts && activeLearningUnit().current.fallback &&
      !listeningModes.has(activeLearningUnit().current.mode), "audio failure changes mode without grading");
    failed++;
  }
  answer(true);
  if (activeLearningUnit().phase === "first") advanceLearningUnit();
  else tick(500);
}
check(failed === audioIds.length && activeLearningUnit().attempts === 9, "each unavailable voice permits a three-mode non-audio pass");
speechMode = "ok";

const gapIds = startTest("it", "B1", "zh", 10);
flipCards(gapIds);
for (let i = 0; i < gapIds.length; i++) {
  answer(i !== gapIds.length - 1);
  advanceLearningUnit();
}
const missed = gapIds.at(-1);
let intervening = 0;
while (activeLearningUnit().current.cardId !== missed && intervening < 15) {
  answer(true);
  tick(500);
  intervening++;
}
check(intervening >= 3, "learner sees other cards before a missed card");
check(normalizedPos("VER:pres") === "verb" && normalizedPos("n") === "noun" &&
  normalizedPos("adjective") === "adjective" && !normalizedPos("unrecognised"), "shared POS encoding");
check(cardMetadata({ pos: "NOM", gender: "阴性", ipa: "x", language: "fr", term: "x" }, "en") ===
  "noun (feminine) · /x/", "POS precedes IPA and gender appears once");
check(cardMetadata({ pos: "adv", term: "la x", language: "it" }, "zh") === "副词", "no inferred noun POS");
pauseLearningUnit();
const reviewIds = gapIds.slice(0, 2);
for (const id of reviewIds) state.history[id] = newStudyEntry(new Date());
save();
openLearningUnit(reviewIds.map(learningCardFor), false, true);
check(activeLearningUnit().phase === "first", "review starts with questions");
answer(false);
advanceLearningUnit();
answer(true);
check(unitPercent(activeLearningUnit()) === 16, "fractional progress");
advanceLearningUnit();
while (activeLearningUnit().phase !== "complete") {
  answer(true);
  tick(500);
}
check(activeLearningUnit().attempts === 7 && unitPercent(activeLearningUnit()) === 100, "review repeats missed word");
check(reviewIds.every(id => state.history[id].consolidatedOn), "consolidated once");
print("Checkpoints, audio-failure fallback, deferred retry, retry gap, POS, and review introduction passed.");
"""


def run(body):
    scripts = re.findall(r'<script defer src="([^"?]+)(?:\?[^"]*)?"></script>',
                         (ROOT / "index.html").read_text())
    source = MOCK + "\n".join((ROOT / path).read_text() for path in scripts if path != "progress-sync.js") + body
    node = shutil.which("node")
    engine = node or (str(JSC) if JSC.is_file() else None)
    if not engine:
        raise SystemExit("Install Node.js or run on macOS with JavaScriptCore.")
    if node:
        source = "globalThis.print = console.log;\n" + source
    with tempfile.TemporaryDirectory() as tmp:
        script = Path(tmp) / "check.cjs"
        script.write_text(source)
        result = subprocess.run([engine, str(script)], text=True, capture_output=True)
        if result.returncode:
            raise SystemExit(result.stdout + result.stderr)
        return result.stdout


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group()
    action.add_argument("--audit", type=Path)
    action.add_argument("--new-cards", type=Path)
    args = parser.parse_args()
    if args.audit:
        rows = json.loads(run("""
          print(JSON.stringify(builtIn.filter(card => !normalizedPos(card.pos))
            .map(({language, level, id, term, pos}) => [language, level, id, term, pos ?? ""])
            .sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]) || a[2].localeCompare(b[2]))));
        """))
        with args.audit.open("w", newline="", encoding="utf-8") as file:
            csv.writer(file).writerows([["language", "level", "id", "term", "pos"], *rows])
        print(f"{len(rows)} built-in cards need a POS entry.")
    elif args.new_cards:
        rows = json.loads(args.new_cards.read_text())
        if not isinstance(rows, list) or not rows or any(not isinstance(row, dict) for row in rows):
            raise SystemExit("Expected a non-empty JSON array of card objects.")
        bad = json.loads(run(f"""
          const rows = {json.dumps(rows)};
          print(JSON.stringify(rows.flatMap((card, i) =>
            normalizedPos(card.pos) ? [] : [card.id ?? card.sourceRow ?? (i + 1)])));
        """))
        if bad:
            raise SystemExit("Missing or unsupported POS: " + ", ".join(map(str, bad)))
        print(f"Accepted POS values on all {len(rows)} new cards.")
    else:
        print(run(TEST), end="")


if __name__ == "__main__":
    main()
