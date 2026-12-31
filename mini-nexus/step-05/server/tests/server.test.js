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
