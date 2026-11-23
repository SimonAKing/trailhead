"""Trail statistics for the README: totals per region and difficulty."""
import json
from collections import defaultdict
from pathlib import Path

GREEN, YELLOW, RED, DIM, BOLD, RESET = "\033[32m", "\033[33m", "\033[31m", "\033[2m", "\033[1m", "\033[0m"
COLORS = {"easy": GREEN, "moderate": YELLOW, "hard": RED}

trails = json.loads((Path(__file__).parent.parent / "data" / "trails.json").read_text())

print(f"{BOLD}{'Trail':<22}{'Miles':>6}{'Climb':>8}  Level{RESET}")
for t in sorted(trails, key=lambda t: -t["rating"])[:8]:
    color = COLORS[t["difficulty"]]
    bar = "━" * round(t["gain"] / 300)
    print(f"{t['name']:<22}{t['miles']:>6.1f}{t['gain']:>8,}  {color}{t['difficulty']:<9}{bar}{RESET}")

by_level = defaultdict(list)
for t in trails:
    by_level[t["difficulty"]].append(t)

print()
for level, items in by_level.items():
    miles = sum(t["miles"] for t in items)
    print(f"{COLORS[level]}●{RESET} {level:<9} {len(items):>2} trails  {miles:5.1f} mi")
print(f"{BOLD}Total{RESET}       {len(trails):>2} trails  {sum(t['miles'] for t in trails):5.1f} mi")
