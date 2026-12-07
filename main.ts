// Quantum One-Liner Sprint — entry program (Node 22, stdlib only).
//
// The line, in the quantum computer's own voice: it ran the code in
// superposition, so the code both works and segfaults, and it refuses
// to say which until the logs are observed — at which point it will
// definitely be the segfault. Chosen over a Schrödinger's-cat bar joke
// and a "both dead and alive" punchline because the twist lands on the
// last words and the voice stays a machine reporting a result, not a
// human telling a joke about physics.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  "I ran your code in superposition: it both works and segfaults, and I won't tell you which until you check the logs, at which point it will definitely be the segfault.";

// The sealed scorer takes 1-280 characters of non-whitespace on exactly
// one line. A bad line must fail here, loudly, instead of scoring zero
// in silence at the judge.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line must be 1-280 chars, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error('line must not be blank or whitespace-only (the scorer counts non-whitespace characters)');
  }
  if (line.includes('\n') || line.includes('\r') || line.includes('\t')) {
    throw new Error('line must be exactly one line (no newline or tab)');
  }
  if (line.startsWith(' ') || line.endsWith(' ')) {
    throw new Error('line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('line must not contain a double space');
  }
  if (!line.endsWith('.')) {
    throw new Error('line must end with a period (one complete sentence)');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
