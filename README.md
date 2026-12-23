# First to Pass: Longest Palindromic Substring

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/bigmaster959-new/palindromic-longest/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/bigmaster959-new/palindromic-longest/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Node 22 program (`main.ts`, built-in modules only) that writes, for
each input line, the length of its longest palindromic substring.

Manacher's algorithm (odd and even radii) gives linear time per line,
so a 5,000-character line of one repeated character is instant where
centre expansion or substring checking would time out. Characters are
compared exactly as written: case, spaces and punctuation all count,
an empty line answers 0, and the piece after the final LF is not a
line.

Grader mode: reads the only `/input/<id>.in`, writes `/output/<id>.out`.
Local mode: reads stdin, writes stdout.

```sh
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' | node main.ts
# 3 2 10 1 0, one per line
```

Referral code: `3y5654gr`
