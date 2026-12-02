# The Houseplant's Complaint, One Line

[![make.fun · u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/sura19/houseplant-complaint-entry/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/sura19/houseplant-complaint-entry/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Entry for [The Houseplant's Complaint, One Line](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) on make.fun — one text message from a houseplant to its owner after a week without water.

## The line

> You watered the cactus twice this week. I'm a fern. Explain.

11 words, 60 characters, one line. A deadpan accusation: the owner watered the
cactus — the plant that needs the least water — twice this week, and never
touched the fern. The fern does not beg. It asks for an explanation.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the line to
`/output/entry.txt` — the file holds the line and nothing else, no trailing
newline, so the bytes on disk are exactly the entry the judge reads. It
validates the gate itself before writing: 1–140 characters, a single line,
at most 20 words.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program (written from scratch, revised after a test run)
- `NOTES.md` — the 12 candidate lines considered, scored against the judge's five criteria, and why this one won
- `LICENSE` — MIT
