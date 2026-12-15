import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const assets = new Map([
  ['/widget-meta.html', ['../widget-meta.html', 'text/html']],
  ['/assets/js/widget-meta.js', ['../assets/js/widget-meta.js', 'text/javascript']],
  ['/assets/css/widget-meta.css', ['../assets/css/widget-meta.css', 'text/css']],
  ['/assets/css/theme.css', ['../assets/css/theme.css', 'text/css']],
  ['/api/creators/canal-demo', ['./goal.json', 'application/json']],
]);

export const createDemoServer = () => createServer(async (request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  const asset = assets.get(path);
  if (!asset || request.method !== 'GET') {
    response.writeHead(asset ? 405 : 404).end();
    return;
  }
  try {
    const body = await readFile(new URL(asset[0], import.meta.url));
    response.writeHead(200, { 'content-type': asset[1] + '; charset=utf-8', 'x-content-type-options': 'nosniff' }).end(body);
  } catch {
    response.writeHead(500).end('Arquivo do exemplo indisponível.');
  }
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createDemoServer().listen(4173, '127.0.0.1', () => console.log('Demonstração: http://127.0.0.1:4173/widget-meta.html?slug=canal-demo'));
}
