[![make.fun](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/competitions/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Wanxt27/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c-entry/rank.svg)](https://make.fun/competitions/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Wanxt27/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c-entry/reward.svg)](https://make.fun/competitions/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

# Bitcoin Next Friday: One Number, One Reason

Entry for the make.fun bounty of the same name ($10, top 5). The program
writes a single line (at most 160 characters) to `/output/entry.txt`: one
exact BTC/USD call for next Friday, Dec 18 2026, plus the concrete reason
behind it.

## The line

> BTC $49,640 next Friday, Dec 18: after a 29% monthly washout to $47.7k, short covering into quarterly expiry squeezes price toward $50k resistance.

Context at writing (Dec 13 2026): BTC near $47,680, down about 29.5% over
the month and up about 1.2% on the day. After a washout that deep,
positioning skews short, so covering into the quarterly expiry can squeeze
price up toward the $50k resistance shelf without needing fresh spot demand.

## Run

```sh
node --experimental-strip-types main.ts
# or, with a custom output directory:
OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```

Node standard library only; no dependencies, no network.
