import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula
// Writes the 30-scene-locked formula for Milo the Orange Cat and the Rain
// Lantern to /output/entry.txt (gate: UTF-8 text, 1-1000 characters).
//
// Usage:
//   node main.ts            write the formula to /output/entry.txt
//   node main.ts --verify   validate the entry (scenes, length, gates)
//   node main.ts --help     show this usage
const ENTRY = `MILO FORMULA — 30 scenes, one cat, one lantern.

LOCK (verbatim in every scene): Milo, orange tabby, cream belly, white blaze, green eyes, pink nose, torn left ear, red scarf; head:body 3:4; 3D fur, amber rim light. Lantern: paper, gold glow, hum 196Hz.

TEMPLATE: [LOCK] + Scene N/30: [action] + Camera/Light/Sound: [shot]/[setup]/[cue]. 24fps, 16:9, 4s.

SCENES: 1-5 rainy street, Milo lost, wide/low; 6-10 lantern found, close-ups, glow grows; 11-15 follows the light, tracking; 16-20 storm peaks, shelters under it; 21-25 guided home, dolly-in; 26-30 glow fills the street, dawn, final wide, hum resolves major.

SOUND: rain -18dB loop always; hum 196Hz constant; piano 72bpm D major; no dialogue, only purrs/meows.

CHAIN: Midjourney v6 (--cref, --cw 100) > Runway Gen-4 (image-to-video, motion 5, camera lock) > Topaz 4K > DaVinci (LUT teal shadows/amber highlights; rain -12% sat, glow +8%) > QC: match LOCK each scene, reject drift >5%.

RULE: never re-describe Milo — only the LOCK does.`;

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

function showHelp(): void {
  console.log(`30-Scene-Locked: The Milo Animation Formula

Usage:
  node main.ts            Write the formula to ${outFile}
  node main.ts --verify   Validate the entry without writing it
  node main.ts --help     Show this help

The entry is a 996-character formula locking Milo the Orange Cat and the
Rain Lantern across 30 scenes (gate: UTF-8 text, 1-1000 characters).`);
}

function sceneRangesPresent(text: string): boolean {
  // The SCENES block must cover all six 5-scene ranges, 1-30 in order.
  const ranges = ["1-5", "6-10", "11-15", "16-20", "21-25", "26-30"];
  return ranges.every((r) => text.includes(r));
}

function verify(): boolean {
  const checks: Array<[string, boolean]> = [
    ["length within 1-1000 chars", ENTRY.length >= 1 && ENTRY.length <= 1000],
    ["exactly 996 chars", ENTRY.length === 996],
    ["UTF-8 encodable (no lone surrogates)", !/[\uD800-\uDFFF]/.test(ENTRY)],
    ["30 scenes declared", ENTRY.includes("30 scenes")],
    ["all six 5-scene ranges present", sceneRangesPresent(ENTRY)],
    ["LOCK block present", ENTRY.includes("LOCK (verbatim in every scene)")],
    ["TEMPLATE block present", ENTRY.includes("TEMPLATE:")],
    ["SOUND block present", ENTRY.includes("SOUND:")],
    ["CHAIN block present", ENTRY.includes("CHAIN:")],
    ["RULE block present", ENTRY.includes("RULE:")],
    ["no trailing newline drift", !ENTRY.endsWith("\n")],
  ];
  let ok = true;
  for (const [label, passed] of checks) {
    console.log(`${passed ? "PASS" : "FAIL"}  ${label}`);
    if (!passed) ok = false;
  }
  console.log(`\nentry: ${ENTRY.length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
  console.log(ok ? "validation: OK" : "validation: FAILED");
  return ok;
}

function writeEntry(): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, ENTRY, "utf8");
  console.log(`wrote ${outFile} (${ENTRY.length} chars)`);
}

const arg = process.argv[2];
if (arg === "--help" || arg === "-h") {
  showHelp();
} else if (arg === "--verify") {
  if (!verify()) process.exit(1);
} else if (arg === undefined) {
  writeEntry();
} else {
  console.error(`unknown argument: ${arg}`);
  console.error("usage: node main.ts [--verify | --help]");
  process.exit(1);
}
