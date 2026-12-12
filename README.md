# The Funniest One-Line Excuse for Being Late

[![make.fun bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/emasinves0-commits/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/emasinves0-commits/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

A make.fun bounty entry: one line, the funniest excuse for being late.

## How it works

`main.ts` writes the excuse to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`
(falling back to an `out/` folder beside the script when the variable is unset).
The excuse is a single line of 110 characters: mistaken for the eulogist, the
speaker inherits the widow's notes, whose first page forbids mentioning Debra.

## Run

```sh
node main.ts
```

Node 22.18 or later runs the TypeScript directly. Bun works too:

```sh
bun run main.ts
```
