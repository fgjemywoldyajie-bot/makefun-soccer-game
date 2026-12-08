// Entry for make.fun — "Make the best soccer game" ($100).
// Neon Street Soccer: 5v5, 2-minute match, keyboard + mouse, plain static files
// (game/index.html, one inline script, no library, no network request).
// The match can end: a 2-minute clock, a scoreboard, and a full-time screen.
// This program hands the game in: it copies game/ and screenshots/ from beside
// this file to /output and writes /output/dossier.json with buildDossier from
// the kit's vendored library (vendor/makefun-game.ts, unchanged).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The screenshots in screenshots/ are real renders of this game's own code,
// taken in headless Chrome: 1-kickoff.jpg (kickoff, clock 02:00), 2-play.jpg
// (mid-play, blue driving and shooting), 3-end.jpg (full-time screen).
// Deterministic: fixed file list, no network, no clock, no randomness in output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps, as the kit's starter sets them: the text cap shapes
// the dossier's bytes; the rest refuse an entry the scorer would refuse
// (more than 4 screenshots or one over 256 KiB; game/ over 993 files or
// 48 MiB in all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('wrote /output: game/ + screenshots/ + dossier.json');
} catch (err) {
  if (err instanceof DossierError) {
    // buildDossier stops at its first refusal; the grader keeps a run's
    // output from you, so a local run (MAKEFUN_OUTPUT_DIR=out) is where
    // you read this before you submit.
    console.error('main.ts: no dossier.json written:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
