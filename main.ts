// Your Phone at 3%: A One-Line Comedy Contest — make.fun bounty entry.
// Writes the one-line entry to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  '3% left: bury me with the good cable, not the frayed gas-station one that only charges if you hold it at an angle.';
const MAX_ENTRY_CHARS = 280;

function validate(line) {
  if (typeof line !== 'string' || line.trim().length === 0) {
    throw new Error('entry line must be a non-empty string');
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  if (line !== line.trim()) {
    throw new Error('entry must not have leading or trailing whitespace');
  }
  if (line.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry is ${line.length} chars, over the ${MAX_ENTRY_CHARS} char limit`);
  }
  return line;
}

function writeEntry(line) {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
    return outDir;
  } catch {
    const fallback = join(process.cwd(), 'output');
    mkdirSync(fallback, { recursive: true });
    writeFileSync(join(fallback, 'entry.txt'), line + '\n', 'utf8');
    return fallback;
  }
}

const dir = writeEntry(validate(LINE));
console.log(`Wrote entry.txt (${LINE.length} chars) to ${dir}`);
