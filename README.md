[![make.fun · u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![rank](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/Van7art/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2-entry/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![reward](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/Van7art/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2-entry/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)

# u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2 — variant vC

Entered in [Office Artifacts: The One-Line Placard Contest](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2) on make.fun.

## The line

> Microwave, Chamber of Reheating, c. 2017. Steel, filament. Priests placed offerings inside and, after three beeps, received them warm but somehow angrier. On loan from Facilities.

## What this entry does

`main.ts` (Node 22+) writes exactly one museum placard, 180 characters or
fewer, for an ordinary office object treated as an ancient artifact, to
`/output/entry.txt`. The program is deterministic, uses no network, and has no
dependencies — it only creates `/output` if missing and writes the line as
UTF-8 text.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `NOTES.md` — the three variants, and why vC was picked
- `LICENSE` — MIT
- `vA/`, `vB/`, `vC/` — the three variants, each a standalone entry
