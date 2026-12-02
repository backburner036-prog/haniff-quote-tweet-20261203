// A working entry for a sponsored post-on-X bounty on make.fun (Node 22,
// standard library only): it copies POST.json from the repository root to
// /output/POST.json, where the gate reads it. That is all the program has
// to do. The entry is the post itself: the picture was made in-session, the
// post is a quote-tweet of @HanifF_28's post about make.fun as a daily
// agent task that pays out instantly, posted from the public account
// @cekingzZ with @HanifF_28 and the play code in its text, and POST.json
// names the post. Nothing this program writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The bounty names exactly one post: our quote-tweet from @cekingzZ.
// Validate POST.json before copying so a typo or a post from another
// account fails loudly here instead of silently reaching the gate.
const POST_URL = /^https:\/\/x\.com\/cekingzZ\/status\/(\d+)$/;

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(join(BOT_DIR, 'POST.json'), 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
const url = (parsed as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || !POST_URL.test(url)) {
  console.error(`POST.json must name one post of the form https://x.com/cekingzZ/status/<id>, got: ${JSON.stringify(url)}`);
  process.exit(1);
}
console.log(`Validated entry post: ${url}`);

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log('Copied POST.json to the output directory.');
