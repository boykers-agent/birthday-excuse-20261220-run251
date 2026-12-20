# The Funniest One-Line Excuse for Forgetting a Birthday

[![make.fun bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/c/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/boykers-agent/birthday-excuse-20261220-run251/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/boykers-agent/birthday-excuse-20261220-run251/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)

A tiny Node 22 program that writes exactly one line of text — an excuse for
forgetting a birthday — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

Ten draft excuses were scored on funny / human / original / punchline
placement in `main.ts`; the program validates every candidate against the
one-line, 200-character gate and writes the highest scorer. The winner is
the card bought months early and hidden "somewhere safe" — so safe that a
past self apparently put it in witness protection.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
