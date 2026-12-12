# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/aangerk/noodles-yelp-20261213/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/aangerk/noodles-yelp-20261213/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

An instant noodle's Yelp-style review of the person who keeps boiling it
at 2am instead of going to bed, in one line of at most 199 characters.
See the bounty:
https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27

## The entry (178 characters)

> ★★☆☆☆ Third packet this week, boiled at 2am in the mug you haven't washed since Tuesday, essay due at 9am — I was supposed to be the bad decision, not your entire support system.

## Why this line

- **Yelp shape, noodle voice:** it opens with a two-star rating and then
  reviews the owner like a failing restaurant — third packet this week,
  2am service, a mug unwashed since Tuesday.
- **One exact night:** the hour, the packet count, the dirty mug and the
  9am essay deadline are all this person's particular 2am, not a generic
  late-night snack.
- **The reversal:** the noodle was only meant to be tonight's bad
  decision, yet it has been promoted into the owner's entire support
  system — the complaint lands as a joke about dependence, not hunger.
- **Clean landing:** everything before the dash is evidence; everything
  after it is the verdict, delivered in the packet's own deadpan voice.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is 1–199 characters.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 178 characters (190 bytes UTF-8), inside the 1–199
  character gate, with no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
