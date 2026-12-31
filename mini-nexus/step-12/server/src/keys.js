const crypto = require('node:crypto');

const newStoreKey = () => `nxk_${crypto.randomBytes(24).toString('hex')}`;
const hashKey = (key) => crypto.createHash('sha256').update(key).digest('hex');
const newSerial = () => {
  const part = () => crypto.randomBytes(3).toString('hex').slice(0, 5).toUpperCase();
  return `NXS-${part()}-${part()}`;
};

// Finds the shop behind the key. Every store route runs this first.
const storeAuth = (db) => async (req, res, next) => {
  const key = req.get('x-store-key');
  if (!key) return res.status(401).json({ error: 'Store key required.' });
  const { rows } = await db.query('SELECT id, name, category FROM stores WHERE key_hash = $1', [hashKey(key)]);
  if (!rows[0]) return res.status(401).json({ error: 'Wrong store key.' });
  req.store = rows[0];
  next();
};

module.exports = { newStoreKey, hashKey, newSerial, storeAuth };
