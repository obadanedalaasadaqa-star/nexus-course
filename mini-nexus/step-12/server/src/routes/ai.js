const express = require('express');
const { requireUser } = require('../session');
const { monthByCategory } = require('./spending');

const MIN_RECEIPTS = 3;

// True when every number in the text is one of our own numbers.
function numbersOk(text, facts) {
  const known = [facts.totalFils, ...facts.categories.map((c) => c.spent_fils)].map((f) => (f / 1000).toFixed(2));
  known.push(...facts.categories.map((c) => String(c.receipts)));
  return (text.match(/\d+(\.\d+)?/g) ?? []).every((n) => known.includes(n));
}

module.exports = (db, ai) => {
  const router = express.Router();
  router.use(requireUser(db));

  router.get('/insight', async (req, res) => {
    const categories = await monthByCategory(db, req.user.id);
    if (categories.reduce((n, c) => n + c.receipts, 0) < MIN_RECEIPTS) return res.json({ insight: null, reason: 'not_enough_receipts' });
    // Only totals go to the AI: no name, no email, no serial.
    const facts = { totalFils: categories.reduce((n, c) => n + c.spent_fils, 0), categories };
    let text;
    try {
      text = await ai(facts);
    } catch (err) {
      console.error('[ai]', err.message);
      return res.status(503).json({ error: 'The AI is not available now.' });
    }
    if (!numbersOk(text, facts)) return res.status(502).json({ error: 'The AI used a number we do not know. Try again.' });
    res.json({ insight: text });
  });

  return router;
};
module.exports.numbersOk = numbersOk;
