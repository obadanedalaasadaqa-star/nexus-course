// Starts the server. app.js describes it, so tests can use the app without starting this file.
const { createApp } = require('./app');
const { openDb } = require('./db');

const port = process.env.PORT || 3000;

async function main() {
  const db = await openDb('./data');
  const server = createApp({ db }).listen(port, () => console.log(`Mini-Nexus is running: http://localhost:${port}/api/health`));
}
main().catch((err) => { console.error(err); process.exit(1); });
