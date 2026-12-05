import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Wrong Number, Right Heist",
  "Hook: You are a getaway driver whose only directions come from strangers who dialled the wrong number.",
  "Core loop: Answer the phone, decode a stranger's confused directions, and drive across town before the police connect the dots.",
  "Why replay: Every run deals a new city map, a new cast of wrong-number callers, and a new reason the police are already after you.",
].join("\n");

// Gate check: exactly 4 lines, at most 120 words and 800 characters.
const lines = pitch.split("\n");
const words = pitch.split(/\s+/).filter(Boolean).length;
if (lines.length !== 4) throw new Error(`Pitch has ${lines.length} lines, need exactly 4`);
if (words > 120) throw new Error(`Pitch has ${words} words, over 120`);
if (pitch.length > 800) throw new Error(`Pitch is ${pitch.length} chars, over 800`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${lines.length} lines, ${words} words, ${pitch.length} chars)`);
