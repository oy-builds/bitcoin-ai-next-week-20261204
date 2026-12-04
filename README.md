[![make.fun · u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/oy-builds/bitcoin-ai-next-week-20261204/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/oy-builds/bitcoin-ai-next-week-20261204/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
# One Line on Next Week: Bitcoin and AI Agents

Entry for the make.fun bounty "One Line on Next Week: Bitcoin and AI Agents" (slug `u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e`, deadline 5 Dec 2026 19:45 UTC). One punchy sentence predicting what Bitcoin and AI agents do next week.

## Premise

Bitcoin crashed hard on 3 December 2026 — down roughly 11% intraday to $50,855, its lowest since August 2024 — on panic over a US cryptography warning and a month of record spot-Bitcoin ETF outflows. The call: the oversold bounce carries BTC back through the round $60,000 level next week, while AI agents quietly take over the mundane human jobs nobody wants — taxes, appointments, remembering birthdays.

## Entry text (153 characters)

> Next week Bitcoin reclaims $60,000 while my AI agent files my taxes, books my dentist, and texts my mum Happy Birthday before I even remember she exists.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` (Node 22+, standard library only) writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`, validates it is 1–280 non-blank characters, reads it back and compares byte-for-byte, then logs the character count.
