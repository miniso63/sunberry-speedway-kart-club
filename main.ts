// Sunberry Speedway — entrypoint for the make.fun kart racer bounty.
// Runs on Node 22.18+ (TypeScript executed directly). Copies the playable
// game and screenshots into out/ and writes a dossier describing the entry.
//
// NOTE (submission blocker): the bounty kit's vendor/makefun-game.ts could
// not be obtained in this session, so this file does not yet import
// buildDossier from it. Before submitting, copy vendor/makefun-game.ts from
// the kit unchanged and hand the dossier in through buildDossier as the
// kit starter does, so dossier.json is byte-for-byte what the library writes.
import { cpSync, mkdirSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "out");
mkdirSync(out, { recursive: true });

cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const screenshots = existsSync(join(root, "screenshots"))
  ? readdirSync(join(root, "screenshots")).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort()
  : [];

const dossier = {
  title: "Sunberry Speedway — Kart Club",
  summary:
    "An original offline kart racer in one static HTML file: 8 karts on a " +
    "sunny spline circuit with a pond, grandstand and balloons. 3 laps " +
    "against 7 AI rivals, item boxes (Turbo Berry, Bubble Shield, Jam " +
    "Blob, Comet Star), boost pads, drifting, off-road slowdown, live " +
    "standings, minimap, lap/position HUD, synthesized sound, title menu " +
    "with kart colour picker, countdown start lights and a results podium.",
  howToPlay:
    "Open game/index.html in a desktop browser. Drive with WASD or arrow " +
    "keys, Space uses an item, Shift + steer drifts, mouse clicks menus " +
    "and colours and holding the mouse accelerates. R restarts, M mutes.",
  files: ["game/index.html", ...screenshots.map((s) => "screenshots/" + s)],
  screenshots: screenshots.map((s) => "screenshots/" + s),
};

writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("Sunberry Speedway: wrote out/game, out/screenshots, out/dossier.json");
console.log("Play it by opening game/index.html in a desktop browser.");
