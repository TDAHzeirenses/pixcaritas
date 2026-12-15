import { once } from 'node:events';
import assert from 'node:assert/strict';
import test from 'node:test';
import { createDemoServer } from '../examples/server.mjs';

test('o exemplo oferece a página, os componentes e a meta fictícia em HTTP', async (context) => {
  const server = createDemoServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  const html = await fetch(base + '/widget-meta.html?slug=canal-demo');
  assert.equal(html.status, 200);
  const content = await html.text();
  assert.match(content, /data-goal-progress/);
  for (const [, asset] of content.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
    assert.equal((await fetch(base + asset)).status, 200, asset);
  }
  const model = await (await fetch(base + '/api/creators/canal-demo')).json();
  assert.equal(model.creator.goal.raisedAmountCents, 38250);
  assert.equal((await fetch(base + '/api/creators/unknown')).status, 404);
  assert.equal((await fetch(base + '/.env')).status, 404);
});
