// THE WORLD — Thursday 3 December 2026 (news-image-20261203).
// Node 22, standard library only. The entry is a single composed front page
// (entry.png beside this file); this program copies it to the output
// directory the grader provides. It runs twice and must write identical
// bytes both times, so it does no drawing and no randomness here.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SRC = new URL("./entry.png", import.meta.url);
const DEST = join(OUT_DIR, "entry.png");

// Gate limits for this competition: at most 1 MiB and 1024x1024 pixels.
// Refuse loudly (but still copy) when the picture is past them, so a local
// run shows the problem before submission.
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const bytes = statSync(SRC).size;
const head = readFileSync(SRC).subarray(0, 24);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
if (!isPng && !isJpeg) {
  console.error("main.ts: entry.png is neither a PNG nor a JPEG by its first bytes");
} else if (bytes > MAX_BYTES) {
  console.error(`main.ts: entry.png is ${bytes} bytes (max ${MAX_BYTES})`);
} else if (isPng) {
  // PNG IHDR: width and height are big-endian uint32 at offsets 16 and 20.
  const w = head.readUInt32BE(16);
  const h = head.readUInt32BE(20);
  if (w > MAX_SIDE || h > MAX_SIDE) {
    console.error(`main.ts: entry.png is ${w}x${h} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
}

copyFileSync(SRC, DEST);
