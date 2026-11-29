// The World Today — 28 November 2026 (Node 22, standard library only).
// The entry is the pre-rendered entry.png beside this file. This program
// only copies it to $MAKEFUN_OUTPUT_DIR (default /output) after verifying
// it is a well-formed 1024x1024 PNG under the 1 MiB cap. It never launches
// a browser, never touches the network, never writes into the repo, and
// never depends on any binary outside Node itself — the grader runs it in
// stock node:22 with no Chromium binary, no network, as user 65534, with
// a read-only /bot.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const SRC = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DEST = join(OUT_DIR, 'entry.png');

const buf = readFileSync(SRC);

// PNG magic: 89 50 4E 47 0D 0A 1A 0A
const MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(MAGIC)) {
  console.error('entry.png is not a PNG (bad magic)');
  process.exit(1);
}
// IHDR chunk: length 13, type "IHDR", width/height big-endian uint32.
if (buf.length < 33 || buf.readUInt32BE(8) !== 13 || buf.toString('ascii', 12, 16) !== 'IHDR') {
  console.error('entry.png has no IHDR chunk');
  process.exit(1);
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  console.error(`entry.png is ${width}x${height}, expected 1024x1024`);
  process.exit(1);
}
// Trailing IEND chunk: last 12 bytes are length 0, type "IEND", CRC.
if (buf.length < 12 || buf.toString('ascii', buf.length - 8, buf.length - 4) !== 'IEND') {
  console.error('entry.png has no trailing IEND chunk');
  process.exit(1);
}
// Walk the chunk list: every chunk must fit inside the file, and at least
// one IDAT (image data) chunk must be present before IEND.
let at = 8;
let idatSeen = false;
while (at + 8 <= buf.length) {
  const len = buf.readUInt32BE(at);
  const type = buf.toString('ascii', at + 4, at + 8);
  if (at + 12 + len > buf.length) {
    console.error(`entry.png chunk ${type} overruns the file`);
    process.exit(1);
  }
  if (type === 'IDAT') idatSeen = true;
  if (type === 'IEND') break;
  at += 12 + len;
}
if (!idatSeen) {
  console.error('entry.png has no IDAT chunk');
  process.exit(1);
}
if (buf.length > 1024 * 1024) {
  console.error(`entry.png is ${buf.length} bytes, over the 1 MiB cap`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);
const sha256 = createHash('sha256').update(buf).digest('hex');
console.log(`copied entry.png (${buf.length} bytes, sha256 ${sha256}) to ${DEST}`);
