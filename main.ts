// THE WORLD v2 — Thursday 3 December 2026 (news-image-20261203).
// Eight scenes, all of them Thursday 3 December 2026: Kim heads home
// (lead), the Oasis mall strike in Kyiv, a tanker mined in the Strait of
// Hormuz, Nepal's declaration of 3,915 missing dead, Eisenkot's coalition
// back on track, the WMO's record El Niño, Yamal out for 2026, and
// Jensen Huang facing the Senate — plus a dated index of three more
// stories from the same day. Verified locally 4 Dec 2026: entry.png is
// a 1024x1024 PNG of 930,645 bytes (sha256 53b47dc5…), and two runs of
// this program write byte-identical output.
//
// Node 22, standard library only. The entry is the composed front page
// (entry.png beside this file); this program copies it to the output
// directory the grader provides. It draws nothing and rolls no dice, so
// two runs write identical bytes.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = new URL("./entry.png", import.meta.url);
const TARGET = join(OUTPUT, "entry.png");

// Competition gate caps: 1 MiB and 1024x1024 pixels.
const BYTE_CAP = 1048576;
const SIDE_CAP = 1024;

function checkEntry(path: URL): void {
  const size = statSync(path).size;
  const magic = readFileSync(path).subarray(0, 24);
  const png =
    magic[0] === 0x89 && magic[1] === 0x50 && magic[2] === 0x4e && magic[3] === 0x47;
  const jpeg = magic[0] === 0xff && magic[1] === 0xd8 && magic[2] === 0xff;
  if (!png && !jpeg) {
    console.error("entry.png is neither PNG nor JPEG by its first bytes");
  } else if (size > BYTE_CAP) {
    console.error(`entry.png is ${size} bytes, over the ${BYTE_CAP} cap`);
  } else if (png) {
    const width = magic.readUInt32BE(16);
    const height = magic.readUInt32BE(20);
    if (width > SIDE_CAP || height > SIDE_CAP) {
      console.error(`entry.png is ${width}x${height}, over ${SIDE_CAP}x${SIDE_CAP}`);
    }
  }
}

checkEntry(SOURCE);
copyFileSync(SOURCE, TARGET);
