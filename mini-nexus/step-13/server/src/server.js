// Starts the server. app.js describes it, so tests can use the app without starting this file.
const { createApp } = require('./app');
const { openDb } = require('./db');
const { startLive } = require('./live');

// Stop at once when a secret is missing. A half-working server is worse than none.
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error('JWT_SECRET is missing or too short. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const port = process.env.PORT || 3000;

async function main() {
  const db = await openDb('./data', process.env.DATABASE_URL);
  const server = createApp({ db }).listen(port, () => console.log(`Mini-Nexus is running: http://localhost:${port}/api/health`));
  startLive(server, db);
}
main().catch((err) => { console.error(err); process.exit(1); });
