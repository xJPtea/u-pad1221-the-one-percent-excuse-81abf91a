// The One Percent Excuse: writes exactly one line — the excuse a laptop
// gives for dying at one percent battery — to the output directory.
// The grading sandbox mounts the repository read-only, so the program
// writes nothing next to itself: only $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'I held on at one percent just long enough to watch you mistype your password a third time.';

// The gate refuses anything outside 1-200 characters: fail loudly here
// instead of shipping an entry the scorer would list as invalid.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry is ${LINE.length} characters; the gate needs 1-200`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
