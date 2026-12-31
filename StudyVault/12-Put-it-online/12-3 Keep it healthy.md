---
module: put-it-online
path: server/src/app.js
keywords: nexus, chapter-12
---

# Keep it healthy

#module-put-it-online

## A better health check

`mini-nexus/server/src/app.js`

```js
app.get('/api/health', async (req, res) => {
    await db.query('SELECT 1');
    res.json({ ok: true, name: 'mini-nexus' });
  });
```

- `db.query('SELECT 1')`: the smallest possible question to the database
- `res.json`: comes only if the database has answered

## A small difference

In the real Nexus, `/api/health` only says that the server is awake. It does not ask the database. Your mini version does. Both are fine, but you must know which one you have. If the real one says “ok” and the app still does not load, look at the database next.

## What the numbers mean

- **401**: who are you? Sign in.
- **403**: I know you, but you may not do this.
- **404**: this does not exist (for you).
- **409**: it does not fit together, for example an old price.
- **429**: too many requests, wait a little.
- **500**: our own mistake. Look into the log.

## Plan B for the demo

- The backend on your own laptop, tried the day before.
- Screenshots and a short video of the whole demo.
- A second phone, or a phone hotspot when the Wi-Fi is bad.

## Related Notes

- [[12-3 Practice]]
- [[MOC]]
