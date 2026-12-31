const express = require('express');
const { requireUser } = require('../session');
const { emitToUser } = require('../live');
const { CATEGORIES } = require('./receipts');

// The database adds the numbers up, so every screen shows the same total.
async function monthByCategory(db, userId) {
  const { rows } = await db.query(
    `SELECT category, SUM(total_fils)::int AS spent_fils, COUNT(*)::int AS receipts
       FROM receipts
      WHERE user_id = $1 AND NOT refunded AND created_at >= DATE_TRUNC('month', NOW())
      GROUP BY category
      ORDER BY spent_fils DESC`,
    [userId],
  );
  return rows;
}

// 80 or 100 when this receipt is the one that crossed the line, otherwise null.
function crossed(beforeFils, afterFils, limitFils) {
  const passes = (percent) => beforeFils * 100 < limitFils * percent && afterFils * 100 >= limitFils * percent;
  if (passes(100)) return 100;
  return passes(80) ? 80 : null;
}

async function checkBudget(db, receipt) {
  const budget = await db.query('SELECT limit_fils FROM budgets WHERE user_id = $1 AND category = $2', [receipt.user_id, receipt.category]);
  if (!budget.rows[0]) return null;
  const month = await monthByCategory(db, receipt.user_id);
  const after = month.find((m) => m.category === receipt.category)?.spent_fils ?? 0;
  const level = crossed(after - receipt.total_fils, after, budget.rows[0].limit_fils);
  if (level) emitToUser(receipt.user_id, 'budget:alert', { category: receipt.category, level });
  return level;
}

module.exports = (db) => {
  const router = express.Router();
  router.use(requireUser(db));

  router.get('/month', async (req, res) => {
    const categories = await monthByCategory(db, req.user.id);
    const budgets = await db.query('SELECT category, limit_fils FROM budgets WHERE user_id = $1', [req.user.id]);
    res.json({ totalFils: categories.reduce((n, c) => n + c.spent_fils, 0), categories, budgets: budgets.rows });
  });

  router.put('/budgets', async (req, res) => {
    const { category, limitFils } = req.body ?? {};
    if (!CATEGORIES.includes(category)) return res.status(400).json({ error: 'Choose a category.' });
    if (!Number.isInteger(limitFils) || limitFils <= 0 || limitFils > 100_000_000) return res.status(400).json({ error: 'The limit must be a positive number of fils.' });
    await db.query(
      `INSERT INTO budgets (user_id, category, limit_fils) VALUES ($1, $2, $3)
       ON CONFLICT (user_id, category) DO UPDATE SET limit_fils = EXCLUDED.limit_fils`,
      [req.user.id, category, limitFils],
    );
    res.json({ ok: true });
  });

  return router;
};
Object.assign(module.exports, { monthByCategory, crossed, checkBudget });
