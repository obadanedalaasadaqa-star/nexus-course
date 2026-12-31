const jwt = require('jsonwebtoken');

const signToken = (user) => jwt.sign({ userId: user.id, tv: user.token_version }, process.env.JWT_SECRET, { expiresIn: '7d', algorithm: 'HS256' });

// The user behind a token, or null when the token is wrong, old or signed out.
async function loadUser(db, token) {
  let data;
  try {
    data = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return null;
  }
  const { rows } = await db.query('SELECT * FROM users WHERE id = $1', [data.userId]);
  return rows[0]?.token_version === data.tv ? rows[0] : null;
}

const requireUser = (db) => async (req, res, next) => {
  const token = (req.get('authorization') || '').replace('Bearer ', '');
  const user = await loadUser(db, token);
  if (!user) return res.status(401).json({ error: 'Please sign in.' });
  req.user = user;
  next();
};

module.exports = { signToken, loadUser, requireUser };
