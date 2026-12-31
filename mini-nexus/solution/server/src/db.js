// PGlite is real PostgreSQL that runs inside Node, so there is nothing else to install.
const { PGlite } = require('@electric-sql/pglite');
const { Pool } = require('pg');
const { hashKey, newStoreKey } = require('./keys');

// Safe to run on every start: nothing here deletes data.
const SCHEMA = `
  CREATE TABLE IF NOT EXISTS receipts (
    id          SERIAL PRIMARY KEY,
    store_name  TEXT NOT NULL,
    category    TEXT NOT NULL,
    total_fils  INTEGER NOT NULL CHECK (total_fils > 0),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
  CREATE TABLE IF NOT EXISTS users (
    id             SERIAL PRIMARY KEY,
    name           TEXT NOT NULL,
    email          TEXT NOT NULL UNIQUE,
    password_hash  TEXT NOT NULL,
    token_version  INTEGER NOT NULL DEFAULT 0
  );
  ALTER TABLE receipts ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id);
  ALTER TABLE users ADD COLUMN IF NOT EXISTS serial TEXT UNIQUE;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS points INTEGER NOT NULL DEFAULT 0;
  UPDATE users SET serial = 'NXS-' || UPPER(SUBSTR(MD5(RANDOM()::text), 1, 5)) || '-' || UPPER(SUBSTR(MD5(RANDOM()::text), 1, 5)) WHERE serial IS NULL;
  CREATE TABLE IF NOT EXISTS stores (
    id        SERIAL PRIMARY KEY,
    name      TEXT NOT NULL,
    category  TEXT NOT NULL,
    key_hash  TEXT NOT NULL UNIQUE
  );
  ALTER TABLE receipts ADD COLUMN IF NOT EXISTS store_id INTEGER REFERENCES stores(id);
  ALTER TABLE receipts ADD COLUMN IF NOT EXISTS items JSONB NOT NULL DEFAULT '[]';
  ALTER TABLE receipts ADD COLUMN IF NOT EXISTS points INTEGER NOT NULL DEFAULT 0;
  CREATE TABLE IF NOT EXISTS budgets (
    user_id     INTEGER NOT NULL REFERENCES users(id),
    category    TEXT NOT NULL,
    limit_fils  INTEGER NOT NULL CHECK (limit_fils > 0),
    PRIMARY KEY (user_id, category)
  );
  CREATE TABLE IF NOT EXISTS products (
    id          SERIAL PRIMARY KEY,
    store_id    INTEGER NOT NULL REFERENCES stores(id),
    name        TEXT NOT NULL,
    price_fils  INTEGER NOT NULL CHECK (price_fils > 0),
    stock       INTEGER NOT NULL CHECK (stock >= 0)
  );
  CREATE TABLE IF NOT EXISTS sales (
    id          SERIAL PRIMARY KEY,
    store_id    INTEGER NOT NULL REFERENCES stores(id),
    client_id   TEXT NOT NULL,
    lines       JSONB NOT NULL,
    total_fils  INTEGER NOT NULL,
    receipt_id  INTEGER REFERENCES receipts(id),
    UNIQUE (store_id, client_id)
  );
  ALTER TABLE sales ADD COLUMN IF NOT EXISTS refunded_at TIMESTAMPTZ;
  ALTER TABLE receipts ADD COLUMN IF NOT EXISTS refunded BOOLEAN NOT NULL DEFAULT FALSE;
`;

// Your computer uses PGlite. The online server uses the database in DATABASE_URL.
function connect(folder, url) {
  if (!url) return new PGlite(folder); // no folder: the database lives in memory, for tests
  const pool = new Pool({ connectionString: url });
  return {
    query: (sql, params) => pool.query(sql, params),
    exec: (sql) => pool.query(sql),
    close: () => pool.end(),
    async transaction(work) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const result = await work(client);
        await client.query('COMMIT');
        return result;
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    },
  };
}

async function openDb(folder, url) {
  const db = connect(folder, url);
  await db.exec(SCHEMA);
  await addDemoStore(db);
  return db;
}

// The first start makes one shop to practise with. Its key is shown once and never saved.
async function addDemoStore(db) {
  const { rows } = await db.query('SELECT id FROM stores LIMIT 1');
  let storeId = rows[0]?.id;
  if (!storeId) {
    const key = newStoreKey();
    const added = await db.query('INSERT INTO stores (name, category, key_hash) VALUES ($1, $2, $3) RETURNING id', ['Corner Market', 'Supermarket', hashKey(key)]);
    storeId = added.rows[0].id;
    db.demoKey = key;
    if (!process.env.NODE_TEST_CONTEXT) console.log(`\nYour demo store key (copy it now, it is shown once):\n${key}\n`);
  }
  const products = await db.query('SELECT id FROM products LIMIT 1');
  if (products.rows.length) return;
  for (const [name, price, stock] of [['Bread', 500, 40], ['Eggs', 2100, 20], ['Milk', 1250, 30], ['Coffee', 4750, 3]]) {
    await db.query('INSERT INTO products (store_id, name, price_fils, stock) VALUES ($1, $2, $3, $4)', [storeId, name, price, stock]);
  }
}

module.exports = { openDb };
