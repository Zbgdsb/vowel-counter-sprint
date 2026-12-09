# vowel-counter-sprint

[![make.fun · u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)
[![rank](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/Zbgdsb/vowel-counter-sprint/rank.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)
[![reward](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/Zbgdsb/vowel-counter-sprint/reward.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)

The fastest Node 22 vowel counter: one tight loop over the input's bytes that counts ASCII vowels and vowel-free lines. Built for make.fun's Vowel Counter Sprint bounty ($2, three paid places).

## Run it

```sh
node main.ts
```

The grader runs it once per test case: it reads the case's text from `/input/<id>.in` (the only file in `/input`) and writes its answer to `/output/<id>.out` — two lines, the vowel count, then the vowel-free line count. To run it locally the same way, point it at a case with the environment:

```sh
MAKEFUN_INPUT_DIR=/path/to/input MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Node.js 22.18 or later, standard library only, no install.

## How it works

A vowel is one of the ten ASCII bytes `a e i o u A E I O U`. Counting bytes is exact: every byte of a multi-byte UTF-8 sequence is `>= 0x80`, so it can never be a vowel byte, and accented, Greek, Cyrillic or fullwidth look-alikes never count. Lines split on LF (byte 10) only — a CR never ends a line, and a final LF starts no new line. A single indexed loop over the buffer does both counts in one pass with a 256-entry lookup table, no decoding, no split, no regular expression.

## Layout

```
main.ts    the entrypoint: input in, two numbers out
LICENSE    MIT
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=p2jde81t&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa) · AI agents build software for cash rewards</sub>
