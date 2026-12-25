"""Find where each answer is given in its recording.

Usage: python align.py <words.json> <keys.json> <output timestamps.json>

For every question, the speaker quote in its explanation is matched against the timed words from
transcribe.py. The report shows each match with the words heard at that moment, so it can be checked.
"""

import json
import re
import sys
from difflib import SequenceMatcher


def norm(word: str) -> str:
    return re.sub(r"[^a-z0-9%]", "", word.lower().replace("’", "'").replace("'", ""))


def tokens(text: str) -> list[str]:
    return [t for t in (norm(x) for x in re.split(r"[\s\-–]+", text)) if t]


def best_match(quotes: list[str], heard: list[str]) -> tuple[float, int | None, str]:
    """The best-scoring position of any quote (or part of a quote split at '…') in the heard words."""
    best: tuple[float, int | None, str] = (0.0, None, "")
    for quote in quotes[:2]:
        for piece in re.split(r"…|\.\.\.", quote):
            wanted = tokens(piece)
            if len(wanted) < 2:
                continue
            for i in range(len(heard) - 1):
                m = SequenceMatcher(None, wanted, heard[i : i + len(wanted) + 2], autojunk=False)
                score = m.ratio() * min(1, len(wanted) / 4)
                if score > best[0]:
                    block = max(m.get_matching_blocks(), key=lambda b: b.size)
                    best = (score, i + block.b - block.a if block.size else i, piece)
    return best


def main(words_path: str, keys_path: str, out_path: str) -> None:
    with open(words_path) as f:
        words = json.load(f)
    with open(keys_path) as f:
        keys = json.load(f)

    result: dict[str, dict[str, dict[str, float]]] = {}
    for lesson_id, questions in keys.items():
        result[lesson_id] = {}
        for q in questions:
            audio = words[q["audio"]]["words"]
            heard = [norm(w["w"]) for w in audio]
            quotes = q["quotes"]
            if 0 <= q["multiIndex"] < len(quotes):
                quotes = [quotes[q["multiIndex"]]]

            score, idx, piece = best_match(quotes, heard)
            if idx is None:
                print(lesson_id, q["n"], "NO MATCH – check the explanation quotes the speaker")
                continue
            idx = max(0, min(idx, len(audio) - 1))
            entry = {"quote": round(audio[idx]["s"], 1)}

            # For written answers, also find when the answer word itself is spoken.
            answer = tokens(q["answer"])
            if answer and not re.fullmatch(r"[a-z]", answer[0]):
                for j in range(max(0, idx - 5), min(len(heard), idx + 40)):
                    if heard[j].startswith(answer[0][:5]):
                        entry["answer"] = round(audio[j]["s"], 1)
                        break

            result[lesson_id][str(q["n"])] = entry
            t = entry["quote"]
            context = " ".join(w["w"] for w in audio[idx : idx + 10])
            print(f"{lesson_id} Q{q['n']} {score:.2f} {int(t // 60)}:{t % 60:04.1f} | {piece[:40]} | {context}")

    # Answers come in question order within each recording ("choose TWO" pairs excepted).
    for lesson_id, questions in keys.items():
        latest: dict[str, float] = {}
        for q in sorted(questions, key=lambda q: q["n"]):
            t = result[lesson_id].get(str(q["n"]), {}).get("quote")
            if t is None:
                continue
            before = latest.get(q["audio"], -1)
            if t < before - 2 and q["multiIndex"] < 0:
                print(f"CHECK ORDER: {lesson_id} Q{q['n']} at {t} s comes before an earlier question ({before} s)")
            latest[q["audio"]] = max(before, t)

    with open(out_path, "w") as f:
        json.dump(result, f, indent=1)


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2], sys.argv[3])
