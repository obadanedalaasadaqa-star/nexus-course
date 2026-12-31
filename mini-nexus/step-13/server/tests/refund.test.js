// Your final project. These tests fail until you build the refund.
const test = require('node:test');
const assert = require('node:assert/strict');
process.env.JWT_SECRET = 'only-for-tests-only-for-tests-only-for-tests';
const { createApp } = require('../src/app');
const { openDb } = require('../src/db');

async function soldBill(t) {
  const db = await openDb();
  const server = createApp({ db }).listen(0);
  await new Promise((r) => { server.once('listening', r); });
  t.after(async () => { server.closeAllConnections(); server.close(); await db.close(); });
  const call = async (method, path, body, headers = {}) => {
    const res = await fetch(`http://localhost:${server.address().port}${path}`, { method, headers: { 'content-type': 'application/json', ...headers }, body: body && JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  };
  const { body: { token, user } } = await call('POST', '/api/auth/register', { name: 'Lina', email: 'lina@mini.test', password: 'a long password' });
  const auth = { authorization: `Bearer ${token}` }, storeKey = { 'x-store-key': db.demoKey };
  const { products } = (await call('GET', '/api/till/products', null, storeKey)).body;
  const eggs = products.find((p) => p.name === 'Eggs');
  const { sale } = (await call('POST', '/api/till/sales', { clientId: 'refund-test', serial: user.serial, lines: [{ productId: eggs.id, qty: 2 }], totalFils: 4200 }, storeKey)).body;
  return {
    refund: (headers = storeKey) => call('POST', `/api/till/sales/${sale.id}/refund`, null, headers),
    stock: async () => (await db.query('SELECT stock FROM products WHERE id = $1', [eggs.id])).rows[0].stock,
    points: async () => (await call('GET', '/api/auth/me', null, auth)).body.user.points,
    spent: async () => (await call('GET', '/api/spending/month', null, auth)).body.totalFils,
  };
}

test('a refund gives back the stock and the points, and leaves the month total', async (t) => {
  const s = await soldBill(t);
  assert.deepEqual([await s.stock(), await s.points(), await s.spent()], [18, 4, 4200]);
  assert.equal((await s.refund()).status, 200);
  assert.deepEqual([await s.stock(), await s.points(), await s.spent()], [20, 0, 0]);
});

test('the same sale cannot be refunded twice', async (t) => {
  const s = await soldBill(t);
  const both = await Promise.all([s.refund(), s.refund()]);
  assert.deepEqual(both.map((r) => r.status).sort(), [200, 409]);
  assert.deepEqual([await s.stock(), await s.points()], [20, 0]);
});

test('a refund needs the store key', async (t) => {
  const s = await soldBill(t);
  assert.equal((await s.refund({})).status, 401);
  assert.equal(await s.stock(), 18);
});
