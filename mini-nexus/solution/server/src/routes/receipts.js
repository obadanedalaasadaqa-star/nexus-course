const express = require('express');
const { requireUser } = require('../session');

const CATEGORIES = ['Supermarket', 'Food', 'Pharmacy', 'Fuel', 'Other'];

// Returns an error text, or null when the receipt is fine.
function checkReceipt(body) {
  const { storeName, category, totalFils } = body ?? {};
  if (typeof storeName !== 'string' || !storeName.trim() || storeName.length > 60) return 'Type the store name.';
  if (!CATEGORIES.includes(category)) return 'Choose a category.';
  if (!Number.isInteger(totalFils) || totalFils <= 0 || totalFils > 100_000_000) return 'The total must be a positive number of fils.';
  return null;
}

module.exports = (db) => {
  const router = express.Router();
  router.use(requireUser(db)); // every route below needs a signed-in user

  router.get('/', async (req, res) => {
    const { rows } = await db.query('SELECT * FROM receipts WHERE user_id = $1 ORDER BY created_at DESC, id DESC LIMIT 50', [req.user.id]);
    res.json({ receipts: rows });
  });

  router.post('/', async (req, res) => {
    const error = checkReceipt(req.body);
    if (error) return res.status(400).json({ error });
    const { storeName, category, totalFils } = req.body;
    const { rows } = await db.query(
      'INSERT INTO receipts (store_name, category, total_fils, user_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [storeName.trim(), category, totalFils, req.user.id],
    );
    res.status(201).json({ receipt: rows[0] });
  });

  return router;
};
module.exports.CATEGORIES = CATEGORIES;
