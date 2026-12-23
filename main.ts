// Longest palindromic substring length, one answer per input line.
// Manacher's algorithm: linear time even for a 5,000-character line of
// one repeated character, where centre expansion is quadratic.
// Characters are compared exactly: case, spaces and punctuation count.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Longest palindromic substring length of one line (bytes = characters).
function longestPalindrome(s: string): number {
  const n = s.length;
  if (n < 2) return n;
  // Whole-line palindrome is the ceiling; Manacher finds it in O(n).
  let best = 1;
  // Odd radii: d1[i] = radius count centred at i, length 2*d1[i]-1.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s.charCodeAt(i - k) === s.charCodeAt(i + k)) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
    if (best === n) return n;
  }
  // Even radii: d2[i] = radius centred between i-1 and i, length 2*d2[i].
  const d2 = new Int32Array(n);
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s.charCodeAt(i - k - 1) === s.charCodeAt(i + k)) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) { l = i - k; r = i + k - 1; }
    if (best === n) return n;
  }
  return best;
}

// Split file text into lines: every line ends in LF, and the empty
// piece after the final LF is not a line. Interior empty lines stay.
function answersFor(text: string): string {
  if (text === '') return '';
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  const out = new Array<string>(lines.length);
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (line.endsWith('\r')) line = line.slice(0, -1);
    out[i] = String(longestPalindrome(line));
  }
  return out.join('\n') + '\n';
}

// Grader mode: the only file in /input is <id>.in, answer /output/<id>.out.
function runGrader(): boolean {
  if (!existsSync('/input')) return false;
  const inputs = readdirSync('/input').filter((f) => f.endsWith('.in'));
  if (inputs.length === 0) return false;
  mkdirSync('/output', { recursive: true });
  for (const name of inputs) {
    const text = readFileSync(join('/input', name), 'latin1');
    const outName = name.replace(/\.in$/, '.out');
    writeFileSync(join('/output', outName), answersFor(text), { mode: 0o644 });
  }
  return true;
}

if (!runGrader()) {
  // Local mode: read stdin, write stdout, same line rules.
  const text = readFileSync(0, 'latin1');
  process.stdout.write(answersFor(text));
}
