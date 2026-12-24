import json
import re
from collections import Counter
from datetime import datetime
from pathlib import Path

NUDGE = re.compile(r"(status|continue|go on|proceed|sup|ping|any news|any update|ну)\W*", re.I)

typed, nudges, hours, picks = Counter(), Counter(), Counter(), Counter()
seen = set()

for log in (Path.home() / ".claude" / "projects").glob("*/*.jsonl"):
    for line in log.open(encoding="utf-8", errors="replace"):
        try:
            row = json.loads(line)
        except ValueError:
            continue
        if not isinstance(row, dict) or row.get("type") != "user":
            continue
        if not row.keys() >= {"uuid", "timestamp", "message"} or row["uuid"] in seen:
            continue
        seen.add(row["uuid"])
        if row.get("isSidechain") or row.get("entrypoint") == "sdk-cli":
            continue
        when = datetime.fromisoformat(row["timestamp"].replace("Z", "+00:00")).astimezone()

        result = row.get("toolUseResult")
        if isinstance(result, dict) and "answers" in result:
            for question in result.get("questions", []):
                answer = result["answers"].get(question["question"])
                if answer is None:
                    continue
                hours[when.hour] += 1
                marked = [o["label"] for o in question["options"] if "(recommended)" in o["label"].lower()]
                if len(marked) == 1 and not question.get("multiSelect"):
                    picks[answer == marked[0]] += 1

        if (row.get("origin") or {}).get("kind") != "human":
            continue
        content = row["message"]["content"]
        if isinstance(content, list):
            content = " ".join(part.get("text", "") for part in content)
        week = when.strftime("%G-W%V")
        typed[week] += 1
        nudges[week] += bool(NUDGE.fullmatch(content.strip()))

for week, total in sorted(typed.items()):
    print(f"{week}: {nudges[week]} nudges in {total} messages, {nudges[week] / total:.1%}")
print("multiple-choice questions answered, by hour:", dict(sorted(hours.items())))
print("took the recommended option:", picks[True], "of", sum(picks.values()))
