// Run with: npm test. Every test uses a new database in memory.
const test = require('node:test');
const assert = require('node:assert/strict');
process.env.JWT_SECRET = 'only-for-tests-only-for-tests-only-for-tests';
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

let people = 0;
async function newUser(call, name = 'Lina') {
  const { body } = await call('POST', '/api/auth/register', { name, email: `${name}${++people}@mini.test`, password: 'a long password' });
  return { ...body.user, auth: { authorization: `Bearer ${body.token}` } };
}

const lunch = { storeName: 'Book Cafe', category: 'Food', totalFils: 4500 };

test('a receipt can be saved and read again', async (t) => {
  const { call } = await start(t);
  const { auth } = await newUser(call);
  assert.equal((await call('POST', '/api/receipts', lunch, auth)).status, 201);
  const { body } = await call('GET', '/api/receipts', null, auth);
  assert.equal(body.receipts.length, 1);
  assert.equal(body.receipts[0].total_fils, 4500);
});

test('wrong receipts are refused and nothing is saved', async (t) => {
  const { call } = await start(t);
  const { auth } = await newUser(call);
  for (const change of [{ storeName: '' }, { category: 'Pizza' }, { totalFils: -5 }, { totalFils: 4.5 }, { totalFils: '4500' }]) {
    assert.equal((await call('POST', '/api/receipts', { ...lunch, ...change }, auth)).status, 400, JSON.stringify(change));
  }
  assert.equal((await call('GET', '/api/receipts', null, auth)).body.receipts.length, 0);
});

test('receipts need a signed-in user, and each user sees only their own', async (t) => {
  const { call } = await start(t);
  assert.equal((await call('GET', '/api/receipts')).status, 401);
  const lina = await newUser(call, 'Lina'), omar = await newUser(call, 'Omar');
  await call('POST', '/api/receipts', lunch, lina.auth);
  assert.equal((await call('GET', '/api/receipts', null, omar.auth)).body.receipts.length, 0);
});

test('login works, and both wrong answers look the same', async (t) => {
  const { call, db } = await start(t);
  const lina = await newUser(call);
  assert.equal((await call('POST', '/api/auth/login', { email: lina.email, password: 'a long password' })).status, 200);
  const wrongPassword = await call('POST', '/api/auth/login', { email: lina.email, password: 'not this one' });
  const noAccount = await call('POST', '/api/auth/login', { email: 'nobody@mini.test', password: 'not this one' });
  assert.equal(wrongPassword.status, 401);
  assert.deepEqual(wrongPassword, noAccount);
  const { rows } = await db.query('SELECT password_hash FROM users');
  assert.ok(rows[0].password_hash.startsWith('$2'), 'only a bcrypt hash is stored');
});

test('ten wrong logins, then the server says wait', async (t) => {
  const { call } = await start(t);
  const wrong = { email: 'nobody@mini.test', password: 'not this one' };
  for (let i = 0; i < 10; i++) assert.equal((await call('POST', '/api/auth/login', wrong)).status, 401);
  assert.equal((await call('POST', '/api/auth/login', wrong)).status, 429);
});

test('sign out everywhere stops the old token', async (t) => {
  const { call } = await start(t);
  const { auth } = await newUser(call);
  assert.equal((await call('GET', '/api/auth/me', null, auth)).status, 200);
  await call('POST', '/api/auth/logout-all', null, auth);
  assert.equal((await call('GET', '/api/auth/me', null, auth)).status, 401);
});

const shopping = { items: [{ name: 'Eggs', qty: 2, priceFils: 2100 }, { name: 'Milk', qty: 1, priceFils: 1250 }], totalFils: 5450 };

test('a store sends a receipt: it is saved, points are added, and only that phone hears it', async (t) => {
  const { io } = require('socket.io-client');
  const { startLive } = require('../src/live');
  const { call, db, server, base, storeKey } = await start(t);
  const live = startLive(server, db);
  t.after(() => live.close());
  const lina = await newUser(call, 'Lina'), omar = await newUser(call, 'Omar');
  const phone = (user) => new Promise((resolve, reject) => {
    const s = io(base, { auth: { token: user.auth.authorization.slice(7) }, transports: ['websocket'] });
    t.after(() => s.close());
    s.on('connect', () => resolve(s)); s.on('connect_error', reject);
  });
  const [linaPhone, omarPhone] = await Promise.all([phone(lina), phone(omar)]);
  let omarHeard = false;
  omarPhone.on('receipt:new', () => { omarHeard = true; });
  const heard = new Promise((r) => { linaPhone.once('receipt:new', r); });

  const res = await call('POST', '/api/store/receipts', { ...shopping, serial: lina.serial }, storeKey);
  assert.deepEqual([res.status, res.body.points], [201, 5]);
  assert.equal((await heard).total_fils, 5450);
  assert.equal((await call('GET', '/api/auth/me', null, lina.auth)).body.user.points, 5);
  await new Promise((r) => { setTimeout(r, 100); });
  assert.equal(omarHeard, false);
});

test('a store receipt with a problem saves nothing', async (t) => {
  const { call, db, storeKey } = await start(t);
  const { serial } = await newUser(call);
  const send = async (change, headers = storeKey) => (await call('POST', '/api/store/receipts', { ...shopping, serial, ...change }, headers)).status;
  assert.equal(await send({}, {}), 401);
  assert.equal(await send({}, { 'x-store-key': 'nxk_wrong' }), 401);
  assert.equal(await send({ serial: 'NXS-00000-00000' }), 404);
  assert.equal(await send({ totalFils: 1000 }), 400);
  assert.equal((await db.query('SELECT * FROM receipts')).rows.length, 0);
});

test('a live connection needs a valid token', async (t) => {
  const { io } = require('socket.io-client');
  const { startLive } = require('../src/live');
  const { db, server, base } = await start(t);
  const live = startLive(server, db);
  t.after(() => live.close());
  const s = io(base, { auth: { token: 'fake' }, transports: ['websocket'], reconnection: false });
  t.after(() => s.close());
  assert.equal((await new Promise((r) => { s.on('connect_error', r); })).message, 'unauthorized');
});

test('the month total and a budget', async (t) => {
  const { call } = await start(t);
  const { auth } = await newUser(call);
  await call('POST', '/api/receipts', lunch, auth);
  await call('POST', '/api/receipts', { ...lunch, category: 'Fuel', totalFils: 10000 }, auth);
  assert.equal((await call('PUT', '/api/spending/budgets', { category: 'Food', limitFils: 5000 }, auth)).status, 200);
  const { body } = await call('GET', '/api/spending/month', null, auth);
  assert.equal(body.totalFils, 14500);
  assert.deepEqual(body.categories.map((c) => c.category), ['Fuel', 'Food']);
  assert.deepEqual(body.budgets, [{ category: 'Food', limit_fils: 5000 }]);
});

test('a budget warns once at 80 and once at 100 percent', () => {
  const { crossed } = require('../src/routes/spending');
  assert.equal(crossed(0, 7900, 10000), null);
  assert.equal(crossed(7900, 8000, 10000), 80);
  assert.equal(crossed(8000, 9900, 10000), null);
  assert.equal(crossed(9900, 10000, 10000), 100);
  assert.equal(crossed(0, 12000, 10000), 100);
  assert.equal(crossed(10000, 12000, 10000), null);
});

test('the insight uses our numbers, and gets no personal data', async (t) => {
  let sent;
  const { writeInsight } = require('../src/fakeAi');
  const { call } = await start(t, { ai: (facts) => { sent = facts; return writeInsight(facts); } });
  const lina = await newUser(call);
  const ask = () => call('GET', '/api/ai/insight', null, lina.auth);
  assert.equal((await ask()).body.insight, null, 'not enough receipts yet');
  for (let i = 0; i < 3; i++) await call('POST', '/api/receipts', lunch, lina.auth);
  assert.equal((await ask()).body.insight, 'You spent 13.50 JD this month. Most of it, 13.50 JD, went to Food.');
  for (const secret of [lina.name, lina.email, lina.serial]) assert.ok(!JSON.stringify(sent).includes(secret));
});

test('an invented number and a broken AI never reach the user as an answer', async (t) => {
  for (const [ai, status] of [[async () => 'You spent 99.00 JD.', 502], [async () => { throw new Error('down'); }, 503]]) {
    const { call } = await start(t, { ai });
    const { auth } = await newUser(call);
    for (let i = 0; i < 3; i++) await call('POST', '/api/receipts', lunch, auth);
    assert.equal((await call('GET', '/api/ai/insight', null, auth)).status, status);
  }
});

const stockOf = async (db, name) => (await db.query('SELECT stock FROM products WHERE name = $1', [name])).rows[0].stock;
const sale = (products, change) => {
  const id = (name) => products.find((p) => p.name === name).id;
  return { clientId: 'till-1-sale-1', lines: [{ productId: id('Eggs'), qty: 2 }, { productId: id('Milk'), qty: 1 }], totalFils: 5450, ...change };
};

test('a sale changes stock and points once, even when Pay is sent twice', async (t) => {
  const { call, db, storeKey } = await start(t);
  const { serial, auth } = await newUser(call);
  const { products } = (await call('GET', '/api/till/products', null, storeKey)).body;
  const first = await call('POST', '/api/till/sales', sale(products, { serial }), storeKey);
  const again = await call('POST', '/api/till/sales', sale(products, { serial }), storeKey);
  assert.deepEqual([first.status, again.status], [201, 200]);
  assert.equal(first.body.sale.id, again.body.sale.id);
  assert.equal(await stockOf(db, 'Eggs'), 18);
  assert.equal((await call('GET', '/api/auth/me', null, auth)).body.user.points, 5);
});

test('a refused sale changes nothing at all', async (t) => {
  const { call, db, storeKey } = await start(t);
  const { products } = (await call('GET', '/api/till/products', null, storeKey)).body;
  const coffee = products.find((p) => p.name === 'Coffee');
  for (const [change, status] of [
    [{ totalFils: 1 }, 409],
    [{ serial: 'NXS-00000-00000' }, 404],
    [{ lines: [{ productId: coffee.id, qty: 4 }], totalFils: 19000 }, 409],
    [{ lines: [] }, 400],
  ]) assert.equal((await call('POST', '/api/till/sales', sale(products, change), storeKey)).status, status);
  assert.equal(await stockOf(db, 'Eggs'), 20);
  assert.equal((await db.query('SELECT * FROM sales')).rows.length, 0);
});
