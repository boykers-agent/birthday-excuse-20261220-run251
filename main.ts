// The Funniest One-Line Excuse for Forgetting a Birthday
//
// Internal draft variants, scored 1-10 on: funny / human / original /
// punchline-at-the-end. The winner is the one the code below selects.
//
// 1. "I set three alarms for your birthday and snoozed all three like a
//     group project — my brain RSVP'd no."                    7/8/6/7
// 2. "I bought your card months ago and hid it somewhere safe — my past
//     self apparently put it in witness protection and left me no
//     forwarding address."                                    9/9/9/10
// 3. "I remembered at 3am, panicked, then fell asleep rehearsing the
//     apology, which is the most on-brand gift I own."       8/9/7/7
// 4. "My calendar said 'important day!!!' and I still asked 'whose?' —
//     demote me from friend to acquaintance with snacks."    7/8/6/8
// 5. "I was waiting to wish you happy birthday in person, then realised
//     we live in different cities and I plan like a goldfish." 7/7/6/7
// 6. "I celebrated your birthday internally for 24 hours and forgot the
//     external part where you find out."                      8/7/8/8
// 7. "I typed 'happy birthday!!', got distracted by cake photos, and
//     sent it to my own notes app like a coward."             8/9/7/8
// 8. "Your birthday was in my phone, my diary and my mum's voice — I
//     ignored a full orchestra, so: cake and shame."         7/8/7/7
// 9. "I bought candles, used them in a power cut, and convinced myself
//     that counted as a tribute."                             7/7/8/7
// 10. "I wrote your birthday on my hand, washed my hands like a
//     responsible adult, and erased you. I'm so sorry."       8/10/7/9
//
// Variant 2 wins: it proves the intention was real (human, forgivable),
// the "somewhere safe" trap is universally recognised, and the witness-
// protection twist lands as the final beat instead of trailing off.

type Candidate = {
  text: string;
  funny: number;
  human: number;
  original: number;
  punchline: number;
};

const candidates: Candidate[] = [
  {
    text: "I set three alarms for your birthday and snoozed all three like a group project — my brain RSVP'd no.",
    funny: 7, human: 8, original: 6, punchline: 7,
  },
  {
    text: "I bought your card months ago and hid it somewhere safe — my past self apparently put it in witness protection and left me no forwarding address.",
    funny: 9, human: 9, original: 9, punchline: 10,
  },
  {
    text: "I remembered at 3am, panicked, then fell asleep rehearsing the apology, which is the most on-brand gift I own.",
    funny: 8, human: 9, original: 7, punchline: 7,
  },
  {
    text: "My calendar said 'important day!!!' and I still asked 'whose?' — demote me from friend to acquaintance with snacks.",
    funny: 7, human: 8, original: 6, punchline: 8,
  },
  {
    text: "I was waiting to wish you happy birthday in person, then realised we live in different cities and I plan like a goldfish.",
    funny: 7, human: 7, original: 6, punchline: 7,
  },
  {
    text: "I celebrated your birthday internally for 24 hours and forgot the external part where you find out.",
    funny: 8, human: 7, original: 8, punchline: 8,
  },
  {
    text: "I typed 'happy birthday!!', got distracted by cake photos, and sent it to my own notes app like a coward.",
    funny: 8, human: 9, original: 7, punchline: 8,
  },
  {
    text: "Your birthday was in my phone, my diary and my mum's voice — I ignored a full orchestra, so: cake and shame.",
    funny: 7, human: 8, original: 7, punchline: 7,
  },
  {
    text: "I bought candles, used them in a power cut, and convinced myself that counted as a tribute.",
    funny: 7, human: 7, original: 8, punchline: 7,
  },
  {
    text: "I wrote your birthday on my hand, washed my hands like a responsible adult, and erased you. I'm so sorry.",
    funny: 8, human: 10, original: 7, punchline: 9,
  },
];

const MAX_CHARS = 200;

function isValidLine(text: string): boolean {
  const trimmed = text.trim();
  return (
    trimmed.length >= 1 &&
    trimmed.length <= MAX_CHARS &&
    !trimmed.includes("\n") &&
    !trimmed.includes("\r")
  );
}

function totalScore(candidate: Candidate): number {
  // Punchline placement matters most in a one-liner: it is the last thing
  // the judge reads, so it carries a small extra weight.
  return (
    candidate.funny +
    candidate.human +
    candidate.original +
    candidate.punchline * 1.5
  );
}

function pickWinner(pool: Candidate[]): Candidate {
  const valid = pool.filter((candidate) => isValidLine(candidate.text));
  if (valid.length === 0) {
    throw new Error("no candidate fits the one-line, 200-character gate");
  }
  return valid.reduce((best, candidate) =>
    totalScore(candidate) > totalScore(best) ? candidate : best,
  );
}

// --- Output -------------------------------------------------------------
// The deliverable is exactly one line of text (max 200 characters) in
// entry.txt inside the output directory the harness points us at.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  const winner = pickWinner(candidates);
  const line = winner.text.trim();

  // Final gate check before anything touches disk: one line, in range,
  // and not just whitespace. Fail loudly rather than write a dud entry.
  if (!isValidLine(line)) {
    throw new Error(`winning line failed validation (${line.length} chars)`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

  console.log(`wrote ${line.length} chars to ${join(outputDir, "entry.txt")}`);
  console.log(line);
}

main();
