# The Alarm Clock's Funniest Excuse — Entry 2

[![make.fun · u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/shincanx/alarm-clock-excuse-entry2/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/shincanx/alarm-clock-excuse-entry2/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Bounty: [The Alarm Clock's Funniest Excuse](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
($2, free entry). One line, spoken by the alarm clock, at most 100 characters.

## The line

> My batteries died at 5:59. I died doing what I loved: absolutely nothing.

73 characters. Entry 1 ("Nobody wound me last night. I rang on fumes and gave up
at 6:59.") ranked 1533/1618 in round 1, so entry 2 is a new concept: not a clock
that gives up, but a clock delivering its own ironic eulogy — its batteries die
one minute before glory, and its dying confession is that it loved doing nothing.

## Run

```sh
node --experimental-strip-types main.ts
# or: npx tsc main.ts && node main.js
```

Writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `output/`)
and prints it to stdout. The program refuses to write a line outside 1–100
characters or spanning more than one line.
