# Hightale

A fantasy love story you play on a phone. Two druids who should have been rivals, one dying tree, and a thread that makes each of them feel everything the other one does.

A side story, not canon. Plain web page, no build step, works offline once opened. Best held upright.

- `game/` is the whole game. Serve that folder and open it.
- `game/engine/` rules and screens. `game/content/` moves, the Tree, items, the homestead. `game/adventures/` one folder per adventure.
- To add an adventure, make a folder like `01-heartwood` and add it to `game/adventures/index.js`.
- `node tools/check.mjs` checks every map and scene. `node tools/fuzz.mjs 3000` plays random fights. `node tools/serve.mjs` runs it at localhost:4801. `node tools/build.mjs` refreshes the offline list; run it before publishing.

## Licences
The paintings of Ami and Juni, the characters, and the writing: all rights reserved by their author. Scene close-ups from museums and photographers: free licences, see `game/art/CREDITS.md`. Pixel art, sound, music and fonts: free licences, see `game/CREDITS.md`.

## Adventures
1. The Heartwood
2. The Drowned Wedding
3. The Midnight Market
4. The Long Night
5. The City With No Trees

Between them: The Long Table, a supper for everybody, plus odd jobs, a noticeboard, fishing, minding the inn and tall tales. At home: the orchard, with days and moons, crops, cooking and side quests.
