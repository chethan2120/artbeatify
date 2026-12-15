/**
 * Runs after `next build`. On Windows, Next writes its prefetch files as
 * `__next.about/__PAGE__.txt`, but the browser asks for `__next.about.__PAGE__.txt`,
 * so every prefetch 404s. Flatten those folders. Nothing to do on macOS or Linux.
 */
import { existsSync, readdirSync, renameSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';

let moved = 0;

function flatten(dir, target) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const from = join(dir, entry.name);
    const to = `${target}.${entry.name}`;
    if (entry.isDirectory()) flatten(from, to);
    else {
      renameSync(from, to);
      moved++;
    }
  }
  rmdirSync(dir); // empty by now
}

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith('__next.')) flatten(path, path);
    else walk(path);
  }
}

if (existsSync('out')) walk('out');
if (moved) console.log(`Flattened ${moved} prefetch files for static hosting.`);
