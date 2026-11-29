// Static site generator for the news portal.
//   node build.mjs              -> render all pages into dist/
//   node build.mjs --watch      -> rebuild on change (+ Tailwind in watch mode)
//   node build.mjs --serve      -> also start a local server on http://localhost:5173
//   node build.mjs --serve-only -> only serve the existing dist/ folder
import { mkdir, writeFile, cp, readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { dirname, join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, 'dist');
const args = new Set(process.argv.slice(2));

async function build() {
  const started = Date.now();
  const { getPages, searchIndex } = await import('./src/pages/index.mjs');
  const { setRoot } = await import('./src/lib.mjs');

  await mkdir(join(DIST, 'assets'), { recursive: true });
  await cp(join(ROOT, 'src/assets'), join(DIST, 'assets'), { recursive: true });

  const pages = getPages();
  for (const page of pages) {
    const depth = page.path.split('/').length - 1;
    setRoot('../'.repeat(depth));
    const out = join(DIST, page.path);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, page.render());
  }
  setRoot('');
  await writeFile(join(DIST, 'assets/search-index.js'), `window.SEARCH_INDEX = ${JSON.stringify(searchIndex())};\n`);
  console.log(`✓ built ${pages.length} pages in ${Date.now() - started}ms`);
}

function tailwind(watchMode) {
  const bin = join(ROOT, 'node_modules/.bin/tailwindcss');
  const flags = ['-i', 'src/styles.css', '-o', 'dist/assets/styles.css'];
  if (watchMode) flags.push('--watch=always');
  return spawn(bin, flags, { cwd: ROOT, stdio: 'inherit' });
}

function serve(port = Number(process.env.PORT) || 5173) {
  const types = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.json': 'application/json',
  };
  createServer(async (req, res) => {
    let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    let file = join(DIST, path);
    try {
      if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
      res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
      res.end(await readFile(file));
    } catch {
      res.writeHead(404, { 'Content-Type': types['.html'] });
      res.end(await readFile(join(DIST, '404.html')).catch(() => 'Not found'));
    }
  }).listen(port, () => console.log(`→ http://localhost:${port}`));
}

if (args.has('--serve-only')) {
  serve();
} else if (args.has('--watch')) {
  // Each rebuild runs in a fresh process so changed ES modules are re-imported.
  const rebuild = () => spawn(process.execPath, [join(ROOT, 'build.mjs')], { cwd: ROOT, stdio: 'inherit' });
  let timer;
  rebuild().on('exit', () => {
    tailwind(true);
    if (args.has('--serve')) serve();
    watch(join(ROOT, 'src'), { recursive: true }, (_, file) => {
      if (file?.endsWith('.css')) return; // Tailwind handles CSS
      clearTimeout(timer);
      timer = setTimeout(rebuild, 100);
    });
  });
} else {
  await build();
  if (args.has('--serve')) { tailwind(false).on('exit', () => serve()); }
}
