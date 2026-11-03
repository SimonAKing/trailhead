// Trailhead: a tiny web server with no dependencies.
// Serves the site from public/ and the trails as JSON from /api/trails.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { rankTrails } from './src/rank.js';

const PORT = process.env.PORT ?? 3000;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' };
const trails = JSON.parse(await readFile(new URL('./data/trails.json', import.meta.url)));

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const started = performance.now();

  if (url.pathname === '/api/trails') {
    const difficulty = url.searchParams.get('difficulty');
    const list = difficulty ? trails.filter(t => t.difficulty === difficulty) : trails;
    res.writeHead(200, { 'Content-Type': types['.json'] });
    res.end(JSON.stringify(rankTrails(list)));
  } else {
    const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    try {
      const body = await readFile(join('public', file));
      res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'text/plain' });
      res.end(body);
    } catch {
      res.writeHead(404).end('Not found');
    }
  }

  const ms = (performance.now() - started).toFixed(1);
  console.log(`\x1b[32m${res.statusCode}\x1b[0m ${req.method} ${url.pathname} \x1b[2m${ms} ms\x1b[0m`);
});

server.listen(PORT, () => {
  console.log(`\x1b[1m⛰  Trailhead\x1b[0m running at \x1b[36mhttp://localhost:${PORT}\x1b[0m`);
});
