// Writes the rendered page into dist/index.html, so it reads without
// JavaScript and link previews see real content. Runs after both builds.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const page = `${root}dist/index.html`;
const serverDir = `${root}dist-ssr`;

const { render } = await import(pathToFileURL(`${serverDir}/entry-server.js`).href);

const template = readFileSync(page, 'utf8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html has no <!--app-html--> placeholder');
}

writeFileSync(page, template.replace('<!--app-html-->', render()));
rmSync(serverDir, { recursive: true, force: true });
console.log('Prerendered dist/index.html');
