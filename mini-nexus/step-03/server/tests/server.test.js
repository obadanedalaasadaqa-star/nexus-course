// Run with: npm test. Every test uses a new database in memory.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');

async function start(t, options = {}) {
  const server = createApp().listen(0);
  await new Promise((r) => { server.once('listening', r); });
  t.after(async () => {
    server.closeAllConnections(); server.close();
  });
  const base = `http://localhost:${server.address().port}`;
  const call = async (method, path, body, headers = {}) => {
    const res = await fetch(base + path, { method, headers: { 'content-type': 'application/json', ...headers }, body: body && JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  };
  return { call };
}

test('the server says it is healthy', async (t) => {
  const { call } = await start(t);
  const res = await call('GET', '/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.ok, true);
});

test('a wrong address gives 404 as JSON', async (t) => {
  const { call } = await start(t);
  assert.deepEqual(await call('GET', '/api/pizza'), { status: 404, body: { error: 'Not found.' } });
});
