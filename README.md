# Scene-Locked: The Milo Animation Formula

[![make.fun competition](https://img.shields.io/badge/make.fun-competition-blue)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![make.fun rank](https://img.shields.io/badge/make.fun-rank-pending-lightgrey)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![make.fun reward](https://img.shields.io/badge/reward-%242-green)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

Owner: **Devfina05** · Entry for the [make.fun bounty "Scene-Locked: The Milo Animation Formula"](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) ($2 prize pool).

## What it is

A formula a studio could hand to a model: a prompt template, a workflow, the
tool chain and its settings, and a scene-by-scene application to **Milo the
Orange Cat and the Rain Lantern** — from the first rainy street to the
lantern's glow. One character LOCK pasted verbatim into all 30 scenes, one
sound LOCK (rain + the lantern's 196 Hz hum) carried throughout, and a
concrete production chain with settings a stranger can run without asking a
question.

## Run

```sh
node main.ts   # writes /output/entry.txt (996 chars, inside the 1–1000 gate)
```

## The formula

See `main.ts` — it writes the full entry text to `/output/entry.txt`:

- **LOCK** — Milo's design and proportions, described the same way in every
  scene, so nothing drifts between shots.
- **TEMPLATE** — `[LOCK] + Scene N/30 + Camera/Light/Sound`, 24fps, 16:9, 4s
  per scene.
- **SCENES** — six beats of five scenes: lost in the rain, the lantern found,
  following the light, the storm peak, guided home, dawn.
- **SOUND** — rain at −18 dB throughout, lantern hum at 196 Hz constant,
  solo piano at 72 bpm in D major, no dialogue.
- **CHAIN** — Midjourney v6 → Runway Gen-4 → Topaz 4K → DaVinci, with a QC
  gate that rejects any scene drifting more than 5% from the LOCK.

## License

MIT
