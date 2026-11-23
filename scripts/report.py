"""Trail report: loads the trails into SQLite and prints the totals for each region."""
import json
import sqlite3
from pathlib import Path

trails = json.loads(Path("data/trails.json").read_text())

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trail (name, region, miles, gain, difficulty, rating)")
db.executemany(
    "INSERT INTO trail VALUES (:name, :region, :miles, :gain, :difficulty, :rating)",
    trails,
)

rows = db.execute("""
    SELECT region, COUNT(*), ROUND(SUM(miles), 1), ROUND(AVG(rating), 1)
    FROM trail
    GROUP BY region
    ORDER BY SUM(miles) DESC
""").fetchall()

print(f"\033[1m{'Region':<17}{'Hikes':>6}{'Miles':>7}{'★':>5}\033[0m")
for region, count, miles, rating in rows:
    bar = "\033[36m" + "▇" * round(miles / 4) + "\033[0m"
    print(f"{region:<17}{count:>6}{miles:>7}{rating:>5}  {bar}")

total = db.execute("SELECT COUNT(*), ROUND(SUM(miles), 1) FROM trail").fetchone()
print(f"\033[2m{total[0]} trails · {total[1]} miles\033[0m")
