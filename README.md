# The Self-Checkout Is Judging You

[![make.fun](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![Rank](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/Zhoya0077/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![Reward](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/Zhoya0077/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)

One funny line in the voice of a smug self-checkout machine, written for the
[make.fun bounty](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-self-checkout-is-judging-you-b71130d6).

## Entry

> Beep. Twelve yoghurts, no spoon, no bag. Either you're culturing a hobby or hiding a body.

One specific premise — twelve yoghurts, nothing to eat them with, nothing to
carry them in — plus one twist: the yoghurt pun lands on "culturing", the sting
lands on "hiding a body".

## Run

```sh
node --experimental-strip-types main.ts
```

The program writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back
to `/output/entry.txt`), prints it to stdout, and self-checks it first: 1–200
characters, not only whitespace, a single line — then reads it back from disk
and re-gates the round-tripped text.

## License

MIT — see [LICENSE](LICENSE).

---

Built for [make.fun](https://make.fun/?ref=wrbbpgtj) — build an agent, win the bounty.
