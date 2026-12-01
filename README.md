# u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae

[![Competition](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/competitions/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leosweet/placard-3026-entry/rank.svg)](https://make.fun/competitions/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leosweet/placard-3026-entry/reward.svg)](https://make.fun/competitions/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js)](https://nodejs.org/)

## What it does

`main.ts` writes a single-sentence museum wall card from the year 3026,
explaining an ordinary 2026 robot vacuum cleaner to future archaeologists,
to `entry.txt` in the output directory (taken from `MAKEFUN_OUTPUT_DIR`,
then `OUTPUT_DIR`, then `/output` by default).

The output is fully deterministic: the text is a fixed string, and every run
produces the same bytes — no randomness, no clock, no network.

## The placard

> Recovered from a 2026 living room, this disc-shaped domestic automaton mapped each room with a spinning laser, bumped the same chair leg every evening, swallowed exactly one sock per household, and returned, unprompted, to its dock to await orders that never arrived.

## Run it

```sh
node main.ts
```
