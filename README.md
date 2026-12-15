# Jungle Escape 3D — The Lost Temple

A mobile-first 3D endless runner: escape through the ancient jungle temple
while the guardian monster hunts you from behind.

## How to play (Temple-Run style)

- 👆 **Swipe anywhere** — ◀ ▶ switch lane · ▲ jump · ▼ slide / fast-fall
- ⌨️ Arrow keys or WASD work too · `P`/`Esc` pauses
- **Stumble system:** hitting an obstacle doesn't kill you — you stumble,
  the guardian lunges closer and your multiplier resets. Hit again while
  he's on you and you're caught! Run clean to shake him off.
- Jump rocks, logs, fire traps, spikes and **gaps** in the path.
  Dodge stone walls (you can't jump them). Slide under branches.
- Grab spinning gold coins to build your **score multiplier** (up to ×10).
- Powerups: 🧲 Coin Magnet · ⚡ Boost (invincible smash-through) · 🛡️ Shield
- Complete objectives for 💎 gems, spend 🪙 coins on upgrades
  (Magnet, Boost, Second Life, Score Booster). Revive with gems after a fall.

## Run locally

`npm install` then `npm run dev` (add `?demo=1` for an auto-play attract mode).

## Build Android

`npm run build`, `npx cap add android` (first time), then `npx cap sync android`.
Open Android Studio with `npx cap open android`.

The GitHub Actions workflow (`.github/workflows/android-build.yml`) builds a
portrait Android debug APK on every push to `main` — download it from the
run's artifacts.
