"""Convert the reviewed Italiano da zero vocabulary JSON into the app's card registry."""

import argparse
import json
from pathlib import Path
import re


def classroom_cards(rows):
    if not isinstance(rows, list):
        raise ValueError("Expected an array of reviewed vocabulary cards")
    required = ("id", "term", "zh", "en", "sentence", "clozeAnswer", "exampleZh", "exampleEn")
    ids = set()
    terms = set()
    cards = []
    for row in rows:
        if not isinstance(row, dict) or any(
            not isinstance(row.get(field), str) or not row[field].strip() for field in required
        ):
            raise ValueError("Each card needs " + ", ".join(required))
        card_id = row["id"]
        term = " ".join(row["term"].casefold().split()).rstrip("?!.,…").replace("’", "'")
        if not re.fullmatch(r"it-classroom-[a-z0-9]+(?:-[a-z0-9]+)*", card_id):
            raise ValueError(f"Expected a stable it-classroom-* ID, got {card_id}")
        if card_id in ids or term in terms:
            raise ValueError(f"Duplicate classroom vocabulary card: {card_id}")
        if row["sentence"].count("___") != 1:
            raise ValueError(f"Expected one cloze blank for {card_id}")
        ids.add(card_id)
        terms.add(term)
        cards.append({
            **{field: row[field] for field in required},
            **{field: row[field] for field in ("ipa", "note") if isinstance(row.get(field), str)},
            "language": "it", "level": "Pre-A1", "source": "课堂词汇",
        })
    return cards


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reviewed_json", type=Path)
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1] / "lessons/classroom-vocabulary.js")
    args = parser.parse_args()
    cards = classroom_cards(json.loads(args.reviewed_json.read_text(encoding="utf-8-sig")))
    args.output.write_text(f"const classroomVocabularyCards = {json.dumps(cards, ensure_ascii=False, indent=2)};\n", encoding="utf-8")
