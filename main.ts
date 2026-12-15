// Missed the 9 AM Call? Best One-Line Excuse Wins
//
// Twenty original candidate excuses, each scored 0-10 on the five judge
// criteria, in the judge's order:
//   1. isExcuse    — is it a one-line excuse for that missed 9 AM call?
//   2. believable  — could a real person have lived it that morning?
//   3. lands       — does the joke land without explanation?
//   4. tight       — how tight is the wording?
//   5. dodgesStock — does it dodge the usual stock lines?
//
// Craft notes applied while writing (punchline first, shortest setup
// backwards): the setup promises one direction and the ending breaks it;
// the funny word goes last with nothing after the reveal; one exact small
// detail (a time, a room number, a rice cooker) reads as truth and lets
// the absurdity land; self-deprecation mocks the writer's choices, never
// their worth, which is what earns forgiveness; and every word the joke
// survives without was cut.
//
// Weights: believable and lands carry the most (0.25 each) because the
// brief asks for an excuse "believable enough to sting and funny enough
// to be forgiven" — those two are the sting and the forgiveness.
// dodgesStock is next (0.20) because the judge explicitly penalises the
// stock lines. isExcuse and tight share the rest (0.15 each): both are
// pass/fail-ish gates — a line that is not an excuse, or that rambles,
// should sink, but neither should outvote believable-plus-funny.

import { mkdirSync, writeFileSync } from "node:fs";

type Scores = {
  isExcuse: number;
  believable: number;
  lands: number;
  tight: number;
  dodgesStock: number;
};

type Candidate = {
  line: string;
  mechanism: string;
  scores: Scores;
};

const WEIGHTS: Scores = {
  isExcuse: 0.15,
  believable: 0.25,
  lands: 0.25,
  tight: 0.15,
  dodgesStock: 0.2,
};

const CANDIDATES: Candidate[] = [
  {
    line: "Sorry — I joined yesterday's link and presented to an empty room for six confident minutes.",
    mechanism:
      "Setup promises competence (presented, six minutes); the reveal is that the audience never existed, and 'confident' — the self-own — lands last. Yesterday's link is the exact small detail everyone has actually clicked.",
    scores: { isExcuse: 10, believable: 9, lands: 9, tight: 9, dodgesStock: 10 },
  },
  {
    line: "Sorry — I gave my whole update to a muted mic, then took questions from my houseplant.",
    mechanism:
      "Classic remote-work wound (muted mic) escalated by one absurd step: the only audience left is a houseplant, placed last as the punch word.",
    scores: { isExcuse: 8, believable: 9, lands: 9, tight: 9, dodgesStock: 10 },
  },
  {
    line: "Sorry — my toddler hid my phone in the rice cooker, and it rang at 9:04 like a side dish.",
    mechanism:
      "Specific hiding place plus an exact time (9:04) reads as lived truth; 'side dish' reframes the ring as a served course, punch last.",
    scores: { isExcuse: 9, believable: 8, lands: 9, tight: 8, dodgesStock: 10 },
  },
  {
    line: "Sorry — I put 9 AM in the wrong timezone and arrived punctually three hours late.",
    mechanism:
      "Self-own with a paradox: 'punctually' and 'three hours late' collide. Timezone mix-ups are believable but a well-worn remote-work trope, so dodgesStock is marked down.",
    scores: { isExcuse: 10, believable: 9, lands: 7, tight: 8, dodgesStock: 9 },
  },
  {
    line: "Sorry — my smart lock updated overnight and now treats me like a suspicious guest.",
    mechanism:
      "Locked out by your own door: the house itself judges you. 'Suspicious guest' is the demotion, saved for the end.",
    scores: { isExcuse: 9, believable: 8, lands: 8, tight: 9, dodgesStock: 10 },
  },
  {
    line: "Sorry — my cat sat on the router at 8:59 and promoted herself to head of IT.",
    mechanism:
      "Exact time (8:59, one minute before) plus a corporate promotion for the cat; the title is the punch.",
    scores: { isExcuse: 9, believable: 8, lands: 8, tight: 9, dodgesStock: 10 },
  },
  {
    line: "Sorry — I talked for ten minutes before realising my frozen screenshot had been nodding for me.",
    mechanism:
      "The frozen frame as a stand-in colleague. Funny image, but it explains a bad call more than a missed one, so isExcuse suffers.",
    scores: { isExcuse: 7, believable: 8, lands: 8, tight: 7, dodgesStock: 10 },
  },
  {
    line: "Sorry — a pipe burst at 8:52 and I spent the call being professionally rained on indoors.",
    mechanism:
      "Exact time plus 'professionally' doing quiet work: composure claimed, dignity lost. 'Indoors' is the twist word, last.",
    scores: { isExcuse: 9, believable: 8, lands: 8, tight: 8, dodgesStock: 10 },
  },
  {
    line: "Sorry — my dog locked us both on the balcony and looked very pleased with the agenda.",
    mechanism:
      "The dog as meeting chair who has already decided. 'Agenda' reframes a lockout as a calendar event.",
    scores: { isExcuse: 9, believable: 7, lands: 8, tight: 9, dodgesStock: 10 },
  },
  {
    line: "Sorry — I sat in Room 4B ready to present while everyone else met in 4D without me.",
    mechanism:
      "Two room numbers, one letter apart: the smallest possible mistake with total consequences. Very believable, gentler joke.",
    scores: { isExcuse: 10, believable: 9, lands: 7, tight: 9, dodgesStock: 10 },
  },
  {
    line: "Sorry — I found my headset in the fridge, next to yesterday's equally cold coffee.",
    mechanism:
      "Domestic archaeology: headset and coffee both refrigerated, 'equally' quietly admitting a pattern. Slower burn, less sting.",
    scores: { isExcuse: 8, believable: 8, lands: 7, tight: 8, dodgesStock: 10 },
  },
  {
    line: "Sorry — I joined from the nursery and got outvoted by a very awake six-month-old.",
    mechanism:
      "Corporate language ('outvoted') applied to a baby; the exact age is the specificity that sells it.",
    scores: { isExcuse: 8, believable: 8, lands: 8, tight: 9, dodgesStock: 10 },
  },
  {
    line: "Sorry — my laptop chose 8:58 to update, then asked me to admire the percentage.",
    mechanism:
      "Exact time and a personified progress bar. Believable, but the forced-update excuse is nearly as stock as the banned ones.",
    scores: { isExcuse: 9, believable: 9, lands: 7, tight: 9, dodgesStock: 7 },
  },
  {
    line: "Sorry — the neighbour's kid rang six times to ask if I was the Wi-Fi man.",
    mechanism:
      "Rule-of-three energy compressed into 'six times'; the kid's job title for you is the punch. Slightly unclear why it took the whole call.",
    scores: { isExcuse: 8, believable: 7, lands: 8, tight: 9, dodgesStock: 10 },
  },
  {
    line: "Sorry — I rehearsed my update in the shower and lost track of time accepting applause from the shampoo.",
    mechanism:
      "Self-deprecation about vanity rather than competence. Charming, but the longest line here and the excuse is soft.",
    scores: { isExcuse: 8, believable: 7, lands: 8, tight: 6, dodgesStock: 10 },
  },
  {
    line: "Sorry — I read '9 AM sync' as tomorrow's problem and dressed for a meeting with my sofa.",
    mechanism:
      "Honest laziness dressed as a scheduling decision; 'sofa' lands last. Funny, but it confesses rather than excuses.",
    scores: { isExcuse: 8, believable: 8, lands: 8, tight: 8, dodgesStock: 10 },
  },
  {
    line: "Sorry — the window cleaner arrived at 8:57 and I gave my update to the glass instead.",
    mechanism:
      "Exact time, an audience of one stranger behind glass. The image is good; the causal chain needs a beat of thought.",
    scores: { isExcuse: 8, believable: 7, lands: 7, tight: 8, dodgesStock: 10 },
  },
  {
    line: "Sorry — I accepted the invite, declined it, then accepted my own decline.",
    mechanism:
      "Calendar recursion as slapstick. Tight and quotable, but abstract — nobody can picture the morning it happened.",
    scores: { isExcuse: 9, believable: 7, lands: 7, tight: 10, dodgesStock: 10 },
  },
  {
    line: "Sorry — my keys spent the night in my gym bag, and my gym bag spent it at the gym.",
    mechanism:
      "Nested-location joke with a neat parallel structure. The second clause is the reveal; believability is the weak leg.",
    scores: { isExcuse: 9, believable: 7, lands: 8, tight: 8, dodgesStock: 10 },
  },
  {
    line: "Sorry — I waved at the doorbell camera for help and it just recorded my dignity leaving.",
    mechanism:
      "Locked out and filmed by your own house; the camera as unsympathetic witness. 'Dignity leaving' is the sting, last.",
    scores: { isExcuse: 9, believable: 8, lands: 8, tight: 8, dodgesStock: 10 },
  },
];

// Stock wording the judge explicitly penalises. Any candidate containing
// one of these (case-insensitive) is rejected outright, not just scored
// down — the whole point is to dodge them.
const STOCK_PHRASES = [
  "alarm clock",
  "alarm didn't",
  "alarm did not",
  "alarm failed",
  "snooze",
  "overslept",
  "oversleep",
  "slept in",
  "slept through",
  "traffic",
  "gridlock",
  "rush hour",
  "stuck in traffic",
  "train was delayed",
  "bus was late",
  "car wouldn't start",
  "car would not start",
  "flat tyre",
  "flat tire",
];

const MIN_LENGTH = 35;
const MAX_LENGTH = 140; // a winner longer than this is refused

function weightedScore(scores: Scores): number {
  return (
    scores.isExcuse * WEIGHTS.isExcuse +
    scores.believable * WEIGHTS.believable +
    scores.lands * WEIGHTS.lands +
    scores.tight * WEIGHTS.tight +
    scores.dodgesStock * WEIGHTS.dodgesStock
  );
}

function validate(candidates: Candidate[]): void {
  if (candidates.length !== 20) {
    throw new Error(`expected 20 candidates, found ${candidates.length}`);
  }
  const seen = new Set<string>();
  for (const [index, candidate] of candidates.entries()) {
    const label = `candidate ${index + 1}`;
    const { line, mechanism, scores } = candidate;

    if (line.includes("\n") || line.includes("\r")) {
      throw new Error(`${label}: not a single line`);
    }
    if (line !== line.trim()) {
      throw new Error(`${label}: leading or trailing whitespace`);
    }
    if (line.includes("  ")) {
      throw new Error(`${label}: double space`);
    }
    if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
      throw new Error(
        `${label}: length ${line.length} outside ${MIN_LENGTH}-${MAX_LENGTH}`,
      );
    }
    if (!/[.!?]$/.test(line)) {
      throw new Error(`${label}: no terminal punctuation`);
    }
    const key = line.toLowerCase();
    if (seen.has(key)) {
      throw new Error(`${label}: duplicate line`);
    }
    seen.add(key);

    const lower = line.toLowerCase();
    for (const phrase of STOCK_PHRASES) {
      if (lower.includes(phrase)) {
        throw new Error(`${label}: stock wording rejected ("${phrase}")`);
      }
    }

    if (mechanism.trim().length < 40) {
      throw new Error(`${label}: mechanism note too thin to justify the scores`);
    }
    for (const [criterion, value] of Object.entries(scores)) {
      if (!Number.isInteger(value) || value < 0 || value > 10) {
        throw new Error(
          `${label}: score ${criterion}=${value} is not an integer in 0-10`,
        );
      }
    }
  }

  const weightTotal = Object.values(WEIGHTS).reduce((a, b) => a + b, 0);
  if (Math.abs(weightTotal - 1) > 1e-9) {
    throw new Error(`weights sum to ${weightTotal}, not 1`);
  }
}

function main(): void {
  validate(CANDIDATES);

  // Deterministic ranking: weighted score descending, then shorter line
  // (tightness the scores may have missed), then earlier in the list.
  const ranked = CANDIDATES.map((candidate, index) => ({
    candidate,
    index,
    score: weightedScore(candidate.scores),
  })).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.candidate.line.length !== b.candidate.line.length) {
      return a.candidate.line.length - b.candidate.line.length;
    }
    return a.index - b.index;
  });

  const winner = ranked[0];
  const runnerUp = ranked[1];

  if (winner.candidate.line.length > MAX_LENGTH) {
    throw new Error(
      `winner is ${winner.candidate.line.length} chars, over the ${MAX_LENGTH} limit — refusing to submit it`,
    );
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.candidate.line + "\n", "utf8");

  console.log(`Winner: ${winner.candidate.line}`);
  console.log(`Length: ${winner.candidate.line.length} characters`);
  console.log(`Weighted score: ${winner.score.toFixed(2)} / 10`);
  console.log(
    `Runner-up: ${runnerUp.candidate.line} (${runnerUp.score.toFixed(2)} / 10)`,
  );
  console.log(
    `Margin: ${(winner.score - runnerUp.score).toFixed(2)} over the runner-up, from ${CANDIDATES.length} validated candidates`,
  );
}

main();
