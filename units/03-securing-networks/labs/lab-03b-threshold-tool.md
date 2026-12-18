# Lab 3B Tool: Threshold Lab

A short Python script for [Lab 3B](lab-03b-set-the-threshold.md). It runs offline on a lab computer. It reads `scored_events.csv`, a file of 200 made-up network events that an AI detection model scored with a probability of being malicious, and counts what happens at the threshold you choose.

You need Python 3 (no extra packages). Your teacher gives you `scored_events.csv`. Save it in the same folder as the script.

- **Part A:** the file has only the event and its score, so the script counts how many alerts a threshold raises.
- **Part B:** your teacher gives you the full file, which also says which events were real attacks. Now the script also counts attacks caught, attacks missed and false alarms.

```python
"""threshold_lab.py: practice choosing an alert threshold for AI threat detection (Lab 3B).

An AI detection model has scored 200 made-up network events with a probability
that each is malicious (0.00 to 1.00). This script counts, for a threshold you
choose, how many alerts you would get. Once your file says which events were
real attacks (Part B), it also counts attacks caught, attacks missed and
harmless events that raise false alarms.

Usage:
  python threshold_lab.py 0.70          # try a threshold
  python threshold_lab.py table         # compare thresholds 0.10 to 0.90
"""
import csv
import sys

FILE = "scored_events.csv"


def load():
    with open(FILE) as f:
        return list(csv.DictReader(f))


def counts(rows, threshold):
    alerts = caught = missed = false_alarms = 0
    for r in rows:
        alert = float(r["ai_score"]) >= threshold
        alerts += alert
        if "actually_malicious" in r:
            bad = r["actually_malicious"] == "yes"
            if alert and bad:
                caught += 1
            elif bad:
                missed += 1
            elif alert:
                false_alarms += 1
    return alerts, caught, missed, false_alarms


if __name__ == "__main__":
    rows = load()
    answers = "actually_malicious" in rows[0]
    arg = sys.argv[1] if len(sys.argv) > 1 else "table"
    if arg == "table":
        print("threshold  alerts" + ("  caught  missed  false_alarms" if answers else ""))
        for t in [x / 10 for x in range(1, 10)]:
            a, c, m, fa = counts(rows, t)
            line = f"   {t:.1f}      {a:4}"
            if answers:
                line += f"    {c:4}    {m:4}      {fa:4}"
            print(line)
    else:
        t = float(arg)
        a, c, m, fa = counts(rows, t)
        if answers:
            print(f"threshold {t:.2f}: {a} alerts -> {c} real attacks caught, "
                  f"{m} missed, {fa} false alarms")
        else:
            print(f"threshold {t:.2f}: {a} alerts out of {len(rows)} events")
```

## Teacher notes

**Answer key:** sample answers and rubric-level samples for this lab are on the [instructor site](https://instructor.parallax-labs.org/apsec/#u3-lab3b) (sign-in required).
