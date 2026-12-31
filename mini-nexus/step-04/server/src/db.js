// PGlite is real PostgreSQL that runs inside Node, so there is nothing else to install.
const { PGlite } = require('@electric-sql/pglite');

// Safe to run on every start: nothing here deletes data.
const SCHEMA = `
  CREATE TABLE IF NOT EXISTS receipts (
    id          SERIAL PRIMARY KEY,
    store_name  TEXT NOT NULL,
    category    TEXT NOT NULL,
    total_fils  INTEGER NOT NULL CHECK (total_fils > 0),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
`;

async function openDb(folder) {
  const db = new PGlite(folder); // no folder: the database lives in memory, for tests
  await db.exec(SCHEMA);
  return db;
}

module.exports = { openDb };
