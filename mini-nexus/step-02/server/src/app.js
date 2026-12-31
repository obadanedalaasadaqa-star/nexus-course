const express = require('express');

function createApp() {
  const app = express();
  app.use(express.json({ limit: '50kb' }));

  app.get('/api/health', (req, res) => res.json({ ok: true, name: 'mini-nexus' }));
  return app;
}

module.exports = { createApp };
