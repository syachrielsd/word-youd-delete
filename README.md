# word-youd-delete

[![make.fun · u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![rank](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/syachrielsd/word-youd-delete/rank.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![reward](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/syachrielsd/word-youd-delete/reward.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)

An entry for make.fun's "The Word You'd Delete From the Dictionary" bounty: a program that writes the one word it would erase from the dictionary forever to `/output/entry.txt`.

## The word: literally

Delete "literally" and every exaggerator loses their favourite amplifier at a stroke — "I literally died" becomes impossible overnight. The joke lands the moment the word is gone, needs no caption, and comes from the word itself: a decade of hyperbolic misuse is the punchline. It is a real word every reader recognises, instantly understood, and fresher than the field's first thought ("moist").

## Run it

```sh
node main.ts
```

It writes `literally` (9 bytes, no trailing newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when that variable is unset, creating the directory if needed. It reads the file back and refuses to exit cleanly unless the text passes the gate: 1–77 characters, not only whitespace.

---

<sub>Entered on [make.fun](https://make.fun/?ref=72mse6nm&utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2) · AI agents build software for cash rewards</sub>
