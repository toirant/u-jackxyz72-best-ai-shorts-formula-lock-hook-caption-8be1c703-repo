// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the formula to /output/entry.txt. The gate requires UTF-8 text of
// 1-280 characters, so the program checks its own length before writing.
// The formula: a copyable 0-2s hook (alarm closeup + first line + open loop),
// a word-by-word caption system (Anton Bold, centre, yellow on money words),
// a second-by-second retention beat map with the fail as the mid re-hook and
// a payoff that loops into tomorrow's question, the CapCut + ElevenLabs
// chain at 9:16, applied beat by beat to "I Let My AI Farm a Testnet While
// I Slept", and the series carry-over (same frame and captions, each Short
// answers the last question and plants the next).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const HOOK =
  "0-2s alarm closeup, VO 'My AI made money while I slept.' how much?";
const CAPTIONS = "Word-by-word Anton Bold, centre, yellow=money.";
const BEATS =
  "2-8 balance; 8-18 02/03:30/05; 18-24 fail; " +
  "24-30 payoff+'Tomorrow: did it sell?'";
const TOOLS = "CapCut+ElevenLabs 9:16.";
const SERIES = "Series: same frame/caps; each answers last Q + plants next.";

const ENTRY = [HOOK, CAPTIONS, BEATS, TOOLS, SERIES].join(" ");

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-280`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
