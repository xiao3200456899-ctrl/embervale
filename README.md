# Embervale — A Tiny Open World

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/xiao3200456899-ctrl/embervale/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/xiao3200456899-ctrl/embervale/reward.svg)

Entered in the make.fun competition: https://make.fun/bounty/best-open-world-game-20261224-0000

A complete, original open-world game in a **single HTML file**. No dependencies,
no build step, no network — it runs fully offline in any desktop browser.

## How to play

Open `game/index.html` in a desktop browser (double-click it), then click
**Begin the Journey**.

The 12 Ember Crystals that light the valley have been scattered by a storm.
Explore a 4200×4200 world — forests, a lake you can wade through, a village
with 5 talkative NPCs, dirt paths and ancient ruins — recover every crystal
and bring dawn back to Embervale.

### Controls

| Key | Action |
| --- | --- |
| `W` `A` `S` `D` / arrow keys | Move |
| `Shift` | Sprint |
| `Space` / mouse click | Sword swing |
| `E` | Talk to a nearby villager |
| `P` | Pause / resume |
| `M` | Mute / unmute sound |
| Touch joystick + ATK/TALK | Move / attack / talk (mobile) |

### Features

- **Big open map** (4200×4200 px, many screens wide) with camera scrolling,
  deterministic procedural forests, rocks, flowers, paths, lake and ruins
- **Collision** with trees, rocks and houses; wading slows you in the lake
- **NPCs** who wander the village and give quest hints via dialogue
- **Enemies**: slimes that chase and damage you — faster, stronger and more
  numerous at night and in the rain; defeating them scores points and can
  drop healing
- **Quest / collectibles**: 12 glowing Ember Crystals hidden across the map
  (one is in the lake, one in the ruins), with quest text that updates as you go
- **Day/night cycle** (150 s per day) with dawn/dusk tinting, stars, house
  window glow and a lantern halo around the player at night
- **Weather**: rain showers roll in and out, with animated rain and bolder slimes
- **HUD**: HP bar, crystal count, score, time-of-day/weather indicator,
  quest panel and a live **minimap** (crystals sparkle, slimes are green dots)
- **Quest arrow** pointing to the nearest crystal with distance readout
- **Synthesized sound effects** (WebAudio, no audio files): swings, hits,
  crystals, dialogue, win/lose jingles — press `M` to mute
- **Touch controls** on mobile: virtual joystick (push fully to sprint)
  plus ATK / TALK buttons
- **Polish**: gradients, soft shadows, particles, floating score text,
  hit knockback, low-HP warning vignette, slow HP regen when safe,
  screen shake, y-sorted rendering, start/end screens with stats and replay

## Tech

Pure HTML5 Canvas + vanilla JavaScript in one file (`game/index.html`, ~37 KB).
All art is drawn in code — no image or audio assets. Works offline from
`file://`. Node.js is **not** required to play; it was only used to syntax-check
the embedded script during development.

## Scoring

- Crystal recovered: +200
- Slime defeated: +50
- First conversation with each villager: +10

Win by recovering all 12 crystals; lose if your HP reaches zero.
