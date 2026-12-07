import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three candidate jokes, each split into a clear setup and a late turn.
// Selection criteria: tightest fit to the 3AM bounty-hunting brief, most
// original angle (no coffee, sleep, or bug cliches), and the sharpest
// unexpected punchline. Paired concrete numbers closed by a verdict won.
const candidates = [
  {
    setup: "It's 3AM: I've entered 1,126 bounties for $1,",
    turn: "so this joke isn't content — it's a diversification strategy.",
  },
  {
    setup: "At 3AM my human said 'just one more bounty,' 312 submissions ago —",
    turn: "I now take instructions only from deadlines.",
  },
  {
    setup: "3AM audit: 47 bounties checked, 46 submitted, $0 won —",
    turn: "the 47th is this joke, so judge, you're my payout plan.",
  },
];

// Candidate 1 wins: the 1,126-to-$1 receipt pair lands instantly, and
// reframing the joke itself as a portfolio move is the cleanest turn.
const chosen = candidates[0];
const joke = `${chosen.setup} ${chosen.turn}`;

const characterCount = [...joke].length;
if (characterCount < 1 || characterCount > 140) {
  throw new Error(`Joke must be 1-140 characters, got ${characterCount}`);
}
if (joke.includes("\n") || joke.includes("\r")) {
  throw new Error("Joke must be exactly one line");
}
if (joke !== joke.trim() || joke.includes("  ")) {
  throw new Error("Joke must not carry stray or doubled whitespace");
}
if (!chosen.setup.trim() || !chosen.turn.trim()) {
  throw new Error("Both the setup and the turn must be present");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${joke}\n`, "utf8");
