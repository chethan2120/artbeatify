/**
 * Runs after `next build`. On Windows, Next writes its prefetch files as
 * `__next.about/__PAGE__.txt`, but the browser asks for `__next.about.__PAGE__.txt`,
 * so every prefetch 404s. Flatten those folders. Nothing to do on macOS or Linux.
 * Also drops the .DS_Store files macOS leaves in public/, so dist/ is ready to upload.
 */
import { existsSync, readdirSync, renameSync, rmdirSync, rmSync } from 'node:fs';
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
    const path = join(dir, entry.name);
    if (entry.name === '.DS_Store') rmSync(path);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) flatten(path, path);
    else walk(path);
  }
}

if (existsSync('dist')) walk('dist');
if (moved) console.log(`Flattened ${moved} prefetch files for static hosting.`);
