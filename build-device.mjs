import { cpSync, mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(root, 'vercel-dist');

// The release HTML already includes the model, application and NASA snapshot.
// Keep the web root separate from the optional Worker bundle and server code.
mkdirSync(output, { recursive: true });
for (const page of ['index.html', 'classic.html']) {
  copyFileSync(path.join(root, page), path.join(output, page));
}
for (const directory of ['assets', 'vendor']) {
  cpSync(path.join(root, directory), path.join(output, directory), { recursive: true });
}
console.log('Built NADI Flow device edition in vercel-dist/');
