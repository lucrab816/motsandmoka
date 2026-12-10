"""Import reviewed Italiano da zero v0.4 Markdown and binding CSV."""
import csv
import json
from pathlib import Path
import re
import sys

source, audit = map(Path, sys.argv[1:3])
target = Path(__file__).resolve().parents[1] / "lessons/italiano-da-zero.json"
course = json.loads(target.read_text())
bindings = list(csv.DictReader(audit.open(encoding="utf-8-sig", newline="")))
assert len(bindings) == len({row["coreId"] for row in bindings}) == 45

def rows(text):
    return [cells for row in text.splitlines() if row.startswith("|")
            for cells in [[field.strip() for field in row.strip().strip("|").split("|")]]
            if not all(re.fullmatch(r":?-+:?", cell) for cell in cells)]

def bilingual(text):
    en, zh = text.split("ZH:", 1)
    return {"en": en.removeprefix("EN:").strip(), "zh": zh.strip()}

def bind(lesson_id, vocab):
    relevant = [row for row in bindings if row["lesson"] == lesson_id]
    assert len(vocab) == len(relevant) == 5
    for card, row in zip(vocab, relevant):
        assert card["it"] == row["courseTerm"], (card, row)
        card["cardId" if row["action"] == "reuse" else "pendingCardId"] = row["cardId"]

def quiz(text):
    prompt, *questions = re.split(r"(?m)^\*\*Q\d+ · ", text)
    exercises = []
    for index, question in enumerate(questions, 1):
        listening = None
        answer = None
        feedback = None
        title, _, tail = question.partition("\n")
        kind, question = title.split("** — ", 1)
        options = []
        context = []
        for line in tail.splitlines():
            if match := re.match(r"[A-C]\. (.*)", line):
                option = match[1].strip()
                options.append(bilingual("EN:" + option.replace(" / ", " ZH:", 1)) if re.search(r" / .*?[\u3400-\u9fff]", option) else {"it": option})
            elif match := re.match(r"(?:播放|音频内容（仅内部字段）)：(.+)", line):
                listening = match[1]
            elif match := re.match(r"答案 ([A-C])。反馈：(.+)", line):
                answer = ord(match[1]) - ord("A")
                feedback = bilingual("EN:" + match[2].replace(" / ", " ZH:", 1))
            elif line.strip() and not line.startswith("App 验收："):
                context.append(line.strip())
        item = {"id": f"q{index}", "kind": kind, "question": bilingual(question), "options": options, "answer": answer, "feedback": feedback}
        assert answer is not None and feedback and options[answer]
        if context:
            item["context"] = "\n".join(context)
        if listening:
            item["listening"] = listening
        exercises.append(item)
    return prompt.strip(), exercises

def read_lesson(match):
    lesson_id, title, body = match.groups()
    sections = re.split(r"(?m)^## 0[1-6] · [^\n]+\n", body)
    meta, reading, words, grammar, practice, speaking, _ = sections
    topic_en, topic_zh, level, minutes, timing_note = re.search(r"(?m)^\*(.*?) · (.*?)\* \| (.*?) · (.*?) min(.*)$", meta).groups()
    objective = re.search(r"\*\*Learning objective\*\*\s*- EN: (.*?)\s*- ZH: (.*?)\n", meta).groups()
    scene = re.search(r"(?m)^\*\*Scene[^\n]+", meta)[0]
    vocab = []
    for it, en, zh, example in rows(words)[1:]:
        item = {"it": it, "en": en, "zh": zh}
        if lesson_id == "10":
            item["source"] = example
        else:
            translations = example.split(" · ", 2)
            assert len(translations) == 3, example
            item["example"] = dict(zip(("it", "en", "zh"), translations))
        vocab.append(item)
    if lesson_id != "10":
        bind(lesson_id, vocab)
    parts = re.split(r"(?m)^### ([^\n]+)\n", reading)
    scenes = []
    passages = [("", reading)] if len(parts) == 1 else zip(parts[1::2], parts[2::2])
    for index, (heading, passage) in enumerate(passages):
        if lesson_id == "10" and heading == "D. In the street / 问路":
            heading = "D. On the street / 问路"
        table = rows(passage)
        keys = ("speaker", "it", "en", "zh") if table[0][0] == "Speaker" else ("it", "en", "zh")
        scenes.append({"id": str(index + 1), "title": heading, "type": "dialogue" if "speaker" in keys else "passage",
                       "lines": [dict(zip(keys, row)) for row in table[1:]],
                       "notes": "\n".join(line for line in passage.splitlines() if not line.startswith("|")).strip(),
                       "audioPath": f"assets/italian_lesson_{lesson_id}_dialogue{('_' + chr(97+index)) if lesson_id == '10' else ''}.mp3"})
    for scene_data in scenes:
        if (target.parents[1] / scene_data["audioPath"]).is_file():
            scene_data["audio"] = scene_data["audioPath"]
    cover_path = f"assets/italian_lesson_{lesson_id}.webp"
    cover = {"cover": cover_path, "coverAlt": {"en": topic_en, "zh": topic_zh}} if (target.parents[1] / cover_path).is_file() else {}
    _, exercises = quiz(practice)
    icons = {"Giulia": "👩", "Ryan": "👨🏻‍🦱", "Luca": "👨", "Barista": "🧑", "Addetto": "🧑", "Passante": "🧑"}
    for scene_data in scenes:
        scene_data["notes"] = ""
        scene_data["speakerIcons"] = {
            line["speaker"]: icons[line["speaker"]]
            for line in scene_data["lines"] if line.get("speaker") in icons
        }

    assert len(exercises) == (8 if lesson_id == "10" else 6 if lesson_id == "05" else 4)
    speaking = speaking.strip()
    speaking_public = re.sub(r"(?m)^\*\*内部试学验收建议[^\n]*\n*", "", speaking)
    model = re.findall(r"(?m)^示范[^\n]*", speaking_public)
    role = re.split(r"(?m)^\*\*Role-play[^\n]*\n", speaking_public)
    tasks = rows(role[0])
    return {"id": lesson_id, "title": title, "topic": {"en": topic_en, "zh": topic_zh}, "level": level, "minutes": minutes, "timingNote": "" if lesson_id == "10" else timing_note,
            "objective": dict(zip(("en", "zh"), objective)), "warmUp": "", "scene": scene,
            "coverPath": cover_path, **cover,
            "readings": scenes, "vocabulary": vocab if lesson_id != "10" else [], "reviewWords": [],
            "vocabularyNotes": "",
            "grammarText": grammar.strip(), "preQuiz": "", "exercises": exercises,
            "speakingText": "" if lesson_id == "10" else "\n".join(line for line in role[0].splitlines() if not line.startswith("|") and not line.startswith(("示范", "替换："))).strip(),
            "models": model + re.findall(r"(?m)^替换：[^\n]*", role[0]),
            "speakingTasks": [{"task": r[0], "prompt": r[1], "model": r[2]} for r in tasks[1:] if lesson_id != "10"],
            "rolePlay": ""}

first = course["lessons"][0]
bind("01", first["vocabulary"])
course["lessons"] = [first, *[read_lesson(m) for m in re.finditer(r"(?ms)^# Lesson (0[2-9]|10) — ([^\n]+)\n(.*?)(?=^# (?:Lesson|Appendix)|\Z)", source.read_text(encoding="utf-8-sig"))]]
assert [x["id"] for x in course["lessons"]] == [f"{i:02}" for i in range(1,11)]
target.write_text(json.dumps(course, ensure_ascii=False, indent=2) + "\n")
