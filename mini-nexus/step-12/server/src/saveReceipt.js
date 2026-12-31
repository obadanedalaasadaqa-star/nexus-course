// The one place that saves a store receipt. Points and receipt are one statement,
// so both are saved or neither is. No user with this serial means no row comes back.
async function saveReceipt(db, { store, serial, items, totalFils }) {
  const points = Math.floor(totalFils / 1000); // 1 point for each whole dinar
  const { rows } = await db.query(
    `WITH u AS (
       UPDATE users SET points = points + $1::int
        WHERE serial = $2
        RETURNING id
     ), r AS (
       INSERT INTO receipts (user_id, store_id, store_name, category, total_fils, items, points)
       SELECT u.id, $3::int, $4::text, $5::text, $6::int, $7::jsonb, $1::int
         FROM u
       RETURNING *
     )
     SELECT * FROM r`,
    [points, serial, store.id, store.name, store.category, totalFils, JSON.stringify(items)],
  );
  return rows[0] ?? null;
}

module.exports = { saveReceipt };
