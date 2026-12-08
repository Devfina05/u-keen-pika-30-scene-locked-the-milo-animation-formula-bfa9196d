import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula
// Writes the 30-scene-locked formula for Milo the Orange Cat and the Rain
// Lantern to /output/entry.txt (gate: UTF-8 text, 1-1000 characters).
const ENTRY = `MILO FORMULA — 30 scenes, one cat, one lantern.

LOCK (verbatim in every scene): Milo, orange tabby, cream belly, white blaze, green eyes, pink nose, torn left ear, red scarf; head:body 3:4; 3D fur, amber rim light. Lantern: paper, gold glow, hum 196Hz.

TEMPLATE: [LOCK] + Scene N/30: [action] + Camera/Light/Sound: [shot]/[setup]/[cue]. 24fps, 16:9, 4s.

SCENES: 1-5 rainy street, Milo lost, wide/low; 6-10 lantern found, close-ups, glow grows; 11-15 follows the light, tracking; 16-20 storm peaks, shelters under it; 21-25 guided home, dolly-in; 26-30 glow fills the street, dawn, final wide, hum resolves major.

SOUND: rain -18dB loop always; hum 196Hz constant; piano 72bpm D major; no dialogue, only purrs/meows.

CHAIN: Midjourney v6 (--cref, --cw 100) > Runway Gen-4 (image-to-video, motion 5, camera lock) > Topaz 4K > DaVinci (LUT teal shadows/amber highlights; rain -12% sat, glow +8%) > QC: match LOCK each scene, reject drift >5%.

RULE: never re-describe Milo — only the LOCK does.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${outDir}/entry.txt (${ENTRY.length} chars)`);
