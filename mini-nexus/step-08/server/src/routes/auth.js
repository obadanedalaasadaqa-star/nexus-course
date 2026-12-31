const express = require('express');
const bcrypt = require('bcryptjs');
const { rateLimit } = require('express-rate-limit');
const { signToken, requireUser } = require('../session');
const { newSerial } = require('../keys');

const text = (v, min, max) => typeof v === 'string' && v.trim().length >= min && v.length <= max;
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, serial: u.serial, points: u.points });
// Compared when the email is unknown, so both wrong answers take the same time.
const NO_USER_HASH = bcrypt.hashSync('no user has this password', 12);

module.exports = (db) => {
  const router = express.Router();
  const loginLimit = rateLimit({
    windowMs: 15 * 60 * 1000, limit: 10, skipSuccessfulRequests: true,
    message: { error: 'Too many tries. Wait 15 minutes.' },
  });

  router.post('/register', async (req, res) => {
    const { name, email, password } = req.body ?? {};
    if (!text(name, 1, 50)) return res.status(400).json({ error: 'Type your name.' });
    if (!text(email, 5, 100) || !email.includes('@')) return res.status(400).json({ error: 'Type a valid email.' });
    // bcrypt reads only the first 72 bytes of a password
    if (!text(password, 8, 72)) return res.status(400).json({ error: 'The password needs 8 to 72 characters.' });

    const hash = await bcrypt.hash(password, 12);
    const { rows } = await db.query(
      `INSERT INTO users (name, email, password_hash, serial) VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING RETURNING *`,
      [name.trim(), email.trim().toLowerCase(), hash, newSerial()],
    );
    if (!rows[0]) return res.status(409).json({ error: 'This email already has an account.' });
    res.status(201).json({ token: signToken(rows[0]), user: publicUser(rows[0]) });
  });

  router.post('/login', loginLimit, async (req, res) => {
    const { email, password } = req.body ?? {};
    if (!text(email, 1, 100) || !text(password, 1, 72)) return res.status(400).json({ error: 'Type your email and password.' });
    const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email.trim().toLowerCase()]);
    const ok = await bcrypt.compare(password, rows[0]?.password_hash ?? NO_USER_HASH);
    if (!rows[0] || !ok) return res.status(401).json({ error: 'Wrong email or password.' });
    res.json({ token: signToken(rows[0]), user: publicUser(rows[0]) });
  });

  router.get('/me', requireUser(db), (req, res) => res.json({ user: publicUser(req.user) }));

  // One higher version number, and every older token stops working.
  router.post('/logout-all', requireUser(db), async (req, res) => {
    await db.query('UPDATE users SET token_version = token_version + 1 WHERE id = $1', [req.user.id]);
    res.json({ ok: true });
  });

  return router;
};
