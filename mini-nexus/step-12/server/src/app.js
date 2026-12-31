const express = require('express');
const cors = require('cors');
const receiptRoutes = require('./routes/receipts');
const authRoutes = require('./routes/auth');
const storeRoutes = require('./routes/store');
const spendingRoutes = require('./routes/spending');
const aiRoutes = require('./routes/ai');
const { writeInsight } = require('./fakeAi');
const tillRoutes = require('./routes/till');

function createApp({ db, ai = writeInsight }) {
  const app = express();
  app.use(cors()); // the Flutter app in Chrome runs on another port
  app.use(express.json({ limit: '50kb' }));
  app.set('trust proxy', 1); // on Render, requests pass through one proxy

  app.get('/api/health', async (req, res) => {
    await db.query('SELECT 1');
    res.json({ ok: true, name: 'mini-nexus' });
  });
  app.use('/api/auth', authRoutes(db));
  app.use('/api/receipts', receiptRoutes(db));
  app.use('/api/store', storeRoutes(db));
  app.use('/api/spending', spendingRoutes(db));
  app.use('/api/ai', aiRoutes(db, ai));
  app.use('/api/till', tillRoutes(db));
  app.use('/till', express.static(`${__dirname}/../public/till`));

  // Nothing above answered, so the address is wrong.
  app.use((req, res) => res.status(404).json({ error: 'Not found.' }));
  // Any error thrown in a route ends here. The details stay in our log.
  app.use((err, req, res, next) => {
    if (err.status === 400) return res.status(400).json({ error: 'The request is not valid JSON.' });
    console.error(err);
    res.status(500).json({ error: 'Something went wrong.' });
  });
  return app;
}

module.exports = { createApp };
