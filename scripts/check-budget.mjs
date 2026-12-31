/**
 * Fails when a page sends more than it is allowed to on first load.
 * Reads the finished build, so run `npm run build` first.
 */
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

/** Compressed kilobytes per page. An empty Next.js 16.5 app already sends 134 KB of script. */
const budgets = {
  index: { js: 155, css: 15, html: 30 },
  resume: { js: 155, css: 15, html: 20 },
  store: { js: 155, css: 15, html: 20 },
  payments: { js: 155, css: 15, html: 20 },
  health: { js: 155, css: 15, html: 20 },
};

const root = new URL('../.next/', import.meta.url);
const sizeCache = new Map();

async function compressed(path) {
  if (!sizeCache.has(path)) {
    const file = await readFile(new URL(path.replace('/_next/', ''), root));
    sizeCache.set(path, gzipSync(file).length);
  }
  return sizeCache.get(path);
}

async function sumOf(html, pattern) {
  const paths = new Set([...html.matchAll(pattern)].map((match) => match[1]));
  let total = 0;
  for (const path of paths) total += await compressed(path);
  return total;
}

let failed = false;

for (const [page, budget] of Object.entries(budgets)) {
  const html = await readFile(new URL(`server/app/${page}.html`, root), 'utf8');
  const sizes = {
    js: await sumOf(html, /<script[^>]+src="(\/_next\/[^"?]+\.js)(?:\?[^"]*)?"(?![^>]*nomodule)/gi),
    css: await sumOf(html, /<link[^>]+href="(\/_next\/[^"?]+\.css)(?:\?[^"]*)?"/g),
    html: gzipSync(html).length,
  };
  const report = Object.entries(sizes).map(([kind, bytes]) => {
    const kb = bytes / 1024;
    const over = kb > budget[kind];
    failed ||= over;
    return `${kind} ${kb.toFixed(1)}/${budget[kind]} KB${over ? ' OVER' : ''}`;
  });
  console.log(`/${page === 'index' ? '' : page}`.padEnd(12), report.join('   '));
}

if (failed) {
  console.error('\nA page is over its budget. Load the extra code later, or remove it.');
  process.exit(1);
}
