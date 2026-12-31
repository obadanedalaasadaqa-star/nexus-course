const express = require('express');
const { storeAuth } = require('../keys');
const { saveReceipt } = require('../saveReceipt');
const { emitToUser } = require('../live');
const { checkBudget } = require('./spending');

// An error we want the cashier to read.
class Refused extends Error {
  constructor(status, message) { super(message); this.httpStatus = status; }
}

function checkSale(body) {
  const { clientId, lines, totalFils, serial } = body ?? {};
  if (typeof clientId !== 'string' || clientId.length < 8 || clientId.length > 64) return 'Send a clientId.';
  if (!Array.isArray(lines) || !lines.length || lines.length > 100) return 'The bill is empty.';
  if (!lines.every((l) => l && Number.isInteger(l.productId) && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= 1000)) return 'A line is wrong.';
  if (new Set(lines.map((l) => l.productId)).size !== lines.length) return 'Send each product once.';
  if (!Number.isInteger(totalFils)) return 'Send the total.';
  if (serial !== undefined && typeof serial !== 'string') return 'The serial is wrong.';
  return null;
}

// Everything in here is saved together. Any error undoes all of it.
const sell = (db, store, { clientId, lines, totalFils, serial }) => db.transaction(async (tx) => {
  const sale = await tx.query(
    `INSERT INTO sales (store_id, client_id, lines, total_fils) VALUES ($1, $2, '[]', 0)
     ON CONFLICT (store_id, client_id) DO NOTHING RETURNING id`,
    [store.id, clientId],
  );
  if (!sale.rows[0]) return null; // this sale is already saved

  const items = [];
  // the same order every time, so two tills never wait for each other forever
  for (const { productId, qty } of [...lines].sort((a, b) => a.productId - b.productId)) {
    const { rows } = await tx.query(
      `UPDATE products SET stock = stock - $1::int
        WHERE id = $2 AND store_id = $3 AND stock >= $1::int
        RETURNING name, price_fils`,
      [qty, productId, store.id],
    );
    if (!rows[0]) throw new Refused(409, 'An item is missing or out of stock.');
    items.push({ productId, name: rows[0].name, qty, priceFils: rows[0].price_fils }); // our price, not the till's
  }
  const total = items.reduce((n, i) => n + i.qty * i.priceFils, 0);
  if (total !== totalFils) throw new Refused(409, 'A price changed. Check the bill again.');

  let receipt = null;
  if (serial) {
    receipt = await saveReceipt(tx, { store, serial, items, totalFils: total });
    if (!receipt) throw new Refused(404, 'No customer has this serial.');
  }
  await tx.query('UPDATE sales SET lines = $1, total_fils = $2, receipt_id = $3 WHERE id = $4', [JSON.stringify(items), total, receipt?.id ?? null, sale.rows[0].id]);
  return receipt ?? {};
});

const findSale = async (db, store, clientId) => (await db.query('SELECT id, lines, total_fils, receipt_id FROM sales WHERE store_id = $1 AND client_id = $2', [store.id, clientId])).rows[0];

const refund = (db, store, saleId) => db.transaction(async (tx) => {
  // the WHERE lets only the first refund through
  const { rows } = await tx.query(
    `UPDATE sales SET refunded_at = NOW()
      WHERE id = $1 AND store_id = $2 AND refunded_at IS NULL
      RETURNING lines, receipt_id`,
    [saleId, store.id],
  );
  if (!rows[0]) throw new Refused(409, 'This sale was refunded before, or it does not exist.');
  for (const line of rows[0].lines) {
    await tx.query('UPDATE products SET stock = stock + $1::int WHERE id = $2 AND store_id = $3', [line.qty, line.productId, store.id]);
  }
  if (rows[0].receipt_id) {
    await tx.query(
      `WITH r AS (UPDATE receipts SET refunded = TRUE WHERE id = $1 RETURNING user_id, points)
       UPDATE users SET points = users.points - r.points FROM r WHERE users.id = r.user_id`,
      [rows[0].receipt_id],
    );
  }
});

module.exports = (db) => {
  const router = express.Router();
  router.use(storeAuth(db));

  router.get('/products', async (req, res) => {
    const { rows } = await db.query('SELECT id, name, price_fils, stock FROM products WHERE store_id = $1 ORDER BY name', [req.store.id]);
    res.json({ store: req.store.name, products: rows });
  });

  router.post('/sales', async (req, res) => {
    const error = checkSale(req.body);
    if (error) return res.status(400).json({ error });
    try {
      const receipt = await sell(db, req.store, req.body);
      if (receipt?.id) {
        emitToUser(receipt.user_id, 'receipt:new', receipt);
        await checkBudget(db, receipt);
      }
      // a repeated clientId gets the saved sale back, and nothing is sold twice
      res.status(receipt ? 201 : 200).json({ sale: await findSale(db, req.store, req.body.clientId) });
    } catch (err) {
      if (!err.httpStatus) throw err;
      res.status(err.httpStatus).json({ error: err.message });
    }
  });

  router.post('/sales/:id/refund', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) return res.status(400).json({ error: 'The sale number is wrong.' });
    try {
      await refund(db, req.store, id);
      res.json({ ok: true });
    } catch (err) {
      if (!err.httpStatus) throw err;
      res.status(err.httpStatus).json({ error: err.message });
    }
  });

  return router;
};
