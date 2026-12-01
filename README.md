# Standup Alibi Sprint

[![make.fun](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/calebakinjomo/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/calebakinjomo/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the [Standup Alibi Sprint](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101) bounty on make.fun: the funniest one-line excuse for missing the morning standup.

## The entry

> Sorry I missed standup — my neighbour's goat ate the ethernet cable at 8:57 and I spent the whole meeting explaining to IT why the ticket just says 'goat'.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt` — the output directory comes from `MAKEFUN_OUTPUT_DIR` when set, defaulting to `/output`. It validates the line first (one line, 1–180 characters, no leading/trailing whitespace) and reads the file back to confirm the write landed exactly.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
