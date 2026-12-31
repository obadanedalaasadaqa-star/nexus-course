// PGlite is real PostgreSQL that runs inside Node, so there is nothing else to install.
const { PGlite } = require('@electric-sql/pglite');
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
`;

async function openDb(folder) {
  const db = new PGlite(folder); // no folder: the database lives in memory, for tests
  await db.exec(SCHEMA);
  await addDemoStore(db);
  return db;
}

// The first start makes one shop to practise with. Its key is shown once and never saved.
async function addDemoStore(db) {
  const { rows } = await db.query('SELECT id FROM stores LIMIT 1');
  if (rows.length) return;
  const key = newStoreKey();
  await db.query('INSERT INTO stores (name, category, key_hash) VALUES ($1, $2, $3)', ['Corner Market', 'Supermarket', hashKey(key)]);
  db.demoKey = key;
  if (!process.env.NODE_TEST_CONTEXT) console.log(`\nYour demo store key (copy it now, it is shown once):\n${key}\n`);
}

module.exports = { openDb };
