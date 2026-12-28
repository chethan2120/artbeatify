/**
 * Preview the production build locally. `next start` refuses to run with
 * `output: 'export'`, so this serves dist/ the way the static host does.
 *
 *   npm run build && npm start          # http://localhost:3000
 *   PORT=4000 npm start
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] ?? 'dist');
const port = Number(process.env.PORT) || 3000;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

if (!existsSync(join(root, 'index.html'))) {
  console.error(`No build found in ${root} — run "npm run build" first.`);
  process.exit(1);
}

const isFile = (path) => existsSync(path) && statSync(path).isFile();

const server = createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }

  let file = resolve(join(root, pathname));
  let status = 200;
  // Never serve anything outside the build folder.
  if (file !== root && !file.startsWith(root + sep)) file = '';
  if (file && !isFile(file)) file = join(file, 'index.html');
  if (!file || !isFile(file)) {
    file = join(root, '404.html');
    status = 404;
  }

  res.writeHead(status, {
    'Content-Type': types[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Content-Length': statSync(file).size,
    'Cache-Control': 'no-cache',
  });
  if (req.method === 'HEAD') res.end();
  else createReadStream(file).pipe(res);
});

server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE' ? `Port ${port} is already in use — try PORT=${port + 1}.` : error);
  process.exit(1);
});
server.listen(port, '127.0.0.1', () => console.log(`Serving ${root} at http://localhost:${port}`));
