// Run with: npm test. Every test uses a new database in memory.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');
const { openDb } = require('../src/db');

async function start(t, options = {}) {
  const db = await openDb();
  const server = createApp({ db, ...options }).listen(0);
  await new Promise((r) => { server.once('listening', r); });
  t.after(async () => {
    server.closeAllConnections(); server.close();
    await db.close();
  });
  const base = `http://localhost:${server.address().port}`;
  const call = async (method, path, body, headers = {}) => {
    const res = await fetch(base + path, { method, headers: { 'content-type': 'application/json', ...headers }, body: body && JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  };
  return { db, server, base, call, storeKey: { 'x-store-key': db.demoKey } };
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

const lunch = { storeName: 'Book Cafe', category: 'Food', totalFils: 4500 };

test('a receipt can be saved and read again', async (t) => {
  const { call } = await start(t);
  const auth = {};
  assert.equal((await call('POST', '/api/receipts', lunch, auth)).status, 201);
  const { body } = await call('GET', '/api/receipts', null, auth);
  assert.equal(body.receipts.length, 1);
  assert.equal(body.receipts[0].total_fils, 4500);
});

test('wrong receipts are refused and nothing is saved', async (t) => {
  const { call } = await start(t);
  const auth = {};
  for (const change of [{ storeName: '' }, { category: 'Pizza' }, { totalFils: -5 }, { totalFils: 4.5 }, { totalFils: '4500' }]) {
    assert.equal((await call('POST', '/api/receipts', { ...lunch, ...change }, auth)).status, 400, JSON.stringify(change));
  }
  assert.equal((await call('GET', '/api/receipts', null, auth)).body.receipts.length, 0);
});
