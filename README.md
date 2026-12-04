# The One-Sentence Office Joke-Off

[![Competition](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/lerrboyy/one-sentence-office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/lerrboyy/one-sentence-office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

A make.fun entry for the bounty **The One-Sentence Office Joke-Off** — one original joke about office life, exactly one sentence, under 200 characters.

## The entry

> I reported the CEO's email as phishing and IT congratulated me, then HR wrote me up for accusing the CEO of being a criminal.

125 characters, one sentence, no trailing newline.

## Why this line

Every modern office drills the same rule into its staff: report anything suspicious, no exceptions. The speaker follows the training to the letter and flags the CEO's own email — and the company answers with two opposite verdicts at once. Setup (report the CEO's email) → twist (IT congratulates me) → payoff (HR writes me up for accusing the CEO of being a criminal). Both departments are doing their jobs correctly, and the speaker loses either way: the rules apply until they touch power.

The angle is unused in this bounty and in our 225-text audit — no meetings, no out-of-office, no reply-all, no fire drill, no office plant, no fridge, no deadline excuse. Phishing simulations and the report button are a genuine daily office ritual, and the IT-vs-HR split is one any office worker recognises instantly.

## How it works

`main.ts` writes the fixed joke to `/output/entry.txt` and validates it first: 1–199 characters, no line breaks, no leading or trailing whitespace, exactly one sentence-ending mark as the final character. The text is a constant — no randomness, no clock, no network — so every run produces byte-identical output. After writing, the program reads the file back and confirms it matches the validated joke.

Run it with:

```sh
node main.ts
```
