const express = require('express');
const { storeAuth } = require('../keys');
const { saveReceipt } = require('../saveReceipt');
const { emitToUser } = require('../live');
const { checkBudget } = require('./spending');

// For shops that already have their own till.
module.exports = (db) => {
  const router = express.Router();
  router.use(storeAuth(db));

  router.post('/receipts', async (req, res) => {
    const { serial, items, totalFils } = req.body ?? {};
    if (typeof serial !== 'string') return res.status(400).json({ error: 'Send the customer serial.' });
    if (!Array.isArray(items) || !items.length || items.length > 100
      || !items.every((i) => i && typeof i.name === 'string' && Number.isInteger(i.qty) && i.qty > 0 && Number.isInteger(i.priceFils) && i.priceFils > 0)) {
      return res.status(400).json({ error: 'Each item needs a name, a qty and a priceFils.' });
    }
    const sum = items.reduce((n, i) => n + i.qty * i.priceFils, 0);
    if (sum !== totalFils) return res.status(400).json({ error: 'The total does not match the items.' });

    const receipt = await saveReceipt(db, { store: req.store, serial, items, totalFils });
    if (!receipt) return res.status(404).json({ error: 'No customer has this serial.' });
    emitToUser(receipt.user_id, 'receipt:new', receipt); // saved first, sent second
    await checkBudget(db, receipt);
    res.status(201).json({ receiptId: receipt.id, points: receipt.points });
  });

  return router;
};
