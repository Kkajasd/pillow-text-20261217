// Your Pillow Texts You at Midnight — one short funny line, <=140 chars,
// ending with a period, written to /output/entry.txt.
//
// Candidate weighing (judge: humour first, then pillow voice, punchline
// timing, freshness; only-a-pillow-could-send-it beats greeting-card):
//  - "I'm memory foam, so yes, I remember the crying, the drooling, and
//    him. I'd like to forget all three." — tidy triple + callback, but
//    the memory/forget pun is the first idea every entrant reaches for.
//  - Cold-side jealousy ("this relationship is literally one-sided") —
//    good pun, but flipping to the cold side is the most well-worn
//    pillow joke there is; freshness suffers.
//  - "That feather poking your cheek? It's a formal complaint." —
//    deadpan and pillow-only, but static: no midnight-text scene.
//  - A pillow texting at midnight only makes sense if you're still up —
//    so the line should catch you doomscrolling on its face, with a
//    specific elapsed time and a numb corner as the last beat. That
//    scene-setting is fresher than drool/snore/cold-side stock jokes.
import { mkdirSync, writeFileSync } from "node:fs";

// Final pick: "U up?" is the classic midnight-text opener, "Obviously."
// snaps it shut, then the grievance lands with two specific numbers —
// 47 minutes of scrolling, corner numb since minute twelve — so the
// punchline is the pillow quietly enduring it, not a stock sleep joke.
const line =
  "U up? Obviously. You've been doomscrolling on my face for 47 minutes and my corner went numb at minute twelve.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
