# Missed the 9 AM Call? Best One-Line Excuse Wins

[![make.fun](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![rank](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/iosai2035/missed-9am-call-20261215/rank.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![reward](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/iosai2035/missed-9am-call-20261215/reward.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

## The entry

> Sorry — I joined yesterday's link and presented to an empty room for six confident minutes.

**Length:** 91 characters · **Weighted score:** 9.35 / 10

**Runner-up** (9.05 / 10): "Sorry — I gave my whole update to a muted mic, then took questions from my houseplant." It lost by 0.30 because a muted mic means you were *on* the call — it excuses a silent call, not a missed one — while the winner explains a total absence in a single image. The winner's own scores, in judge order, are 10 / 9 / 9 / 9 / 10; it is the only one of the 20 candidates that maxes both the first and the last criterion while staying at 9 or above everywhere else.

## Why it wins

Mapped to the judge's five criteria, in order:

1. **A one-line excuse for that missed 9 AM call.** It opens with "Sorry —", reads exactly like the message you would send a colleague, and the whole absence is explained in one sentence: wrong link, nobody there.
2. **Believable — a real person could have lived it that morning.** Yesterday's meeting link is the most-clicked wrong link in remote work. The exact small detail ("yesterday's link", "six minutes") reads as truth, not invention.
3. **The joke lands without explanation.** The setup promises competence — joined, presented — and the ending breaks it: the room was empty, and the confidence was the problem. "Confident" is the punch word, placed last, with nothing after the reveal.
4. **Tight wording.** 91 characters, no word the joke survives without. Cut "confident" and the sting goes; cut "six" and the lived-in specificity goes.
5. **Dodges the stock lines.** No alarm clock, no traffic, no oversleeping — the program rejects those phrases outright rather than merely scoring them down. The failure is modern, specific, and self-inflicted, which is what makes it forgivable: it mocks the writer's choices, not their worth.

## How it works

`main.ts` is a zero-dependency TypeScript program (Node 22+ runs it directly). It holds 20 original candidate excuse lines, each with a note on the joke mechanism and honest 0–10 scores on the five judge criteria. Before ranking, it validates every candidate:

- single line, no leading/trailing whitespace, no double spaces;
- length between 35 and 140 characters, terminal punctuation required;
- no duplicates (case-insensitive);
- every score within 0–10, and the weights summing to exactly 1;
- stock wording (alarm-clock and traffic excuses and their cousins) rejected outright.

Ranking is deterministic: weighted score descending, ties broken by the shorter line, then by earlier position in the list. The winner is refused if it exceeds 140 characters. The winning line plus a newline is written to `/output/entry.txt`, and the winner, its length, its score, and the runner-up are printed.

## Criteria and weights

| # | Criterion | Weight | Why |
|---|-----------|--------|-----|
| 1 | Is a one-line excuse for the missed call | 0.15 | A gate: necessary, but pass/fail in spirit |
| 2 | Believable — lived it that morning | 0.25 | The "sting" half of the brief |
| 3 | Joke lands without explanation | 0.25 | The "forgiven" half of the brief |
| 4 | Tight wording | 0.15 | Rewards economy without outvoting funny |
| 5 | Dodges stock alarm/traffic lines | 0.20 | Explicitly judged, so weighted above the gates |

Believable and lands carry the most because the brief asks for an excuse "believable enough to sting and funny enough to be forgiven" — those two criteria are the sting and the forgiveness.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

---

Entered on [make.fun](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09) · referral code `57z043hx`
