// A make.fun entry for u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01 (Node 22, standard library
// only): it writes one fixed original joke — the famous last words of a developer about to break production —
// to /output/entry.txt. Deterministic: the same bytes every run, no network, no randomness, no files read
// outside this script. The gate takes UTF-8 text of 1 to 280 characters that is not only white space, and the
// judge reads exactly the bytes written, so write no line end you do not mean to show.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

writeFileSync(
  join(OUTPUT_DIR, 'entry.txt'),
  "It's just a one-line fix, pushed straight to prod on a Friday at 4:59 PM. The tests are green, the logs are quiet, and my laptop is already closed. What could possibly go wrong?",
);
