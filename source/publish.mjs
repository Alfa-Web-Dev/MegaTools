// Build the site and put the result in the repository root, which is what GitHub Pages serves.
// Usage (from anywhere):  node source/publish.mjs
// Everything in the repo root except `source/`, `.git` and `.gitignore` is generated and is replaced on every run.
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '..');
execSync('node build.mjs', { cwd: here, stdio: 'inherit' });
for (const e of fs.readdirSync(root)) if (!['source', '.git', '.gitignore'].includes(e)) fs.rmSync(path.join(root, e), { recursive: true, force: true });
fs.cpSync(path.join(here, 'dist'), root, { recursive: true });
fs.writeFileSync(path.join(root, '.nojekyll'), '');
console.log('Published to', root);
