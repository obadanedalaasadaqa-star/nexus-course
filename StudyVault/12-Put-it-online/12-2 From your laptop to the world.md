---
module: put-it-online
path: server/src/db.js
keywords: nexus, chapter-12
---

# From your laptop to the world

#module-put-it-online

## The same code, two databases

`mini-nexus/server/src/db.js`

```js
function connect(folder, url) {
  if (!url) return new PGlite(folder); // no folder: the database lives in memory, for tests
  const pool = new Pool({ connectionString: url });
```

- `if (!url)`: no address? Then use the small database in a folder
- `Pool`: a few open connections to the big database, shared by all requests

## A true story: “vite: not found”

When we added the till, our deploy failed. On our laptops it worked. The reason: the server did not install the packages that are only for building. The till needs one of them, called Vite. The log said it in one line: `vite: not found`. We changed the build command, and it worked. The users noticed nothing, because the old version kept running.

## Three words to know

- **Deploy**: put a new version online.
- **Environment variable**: a setting outside of the code, such as `DATABASE_URL`.
- **Log**: the diary of the server. Look there first when something is wrong.

## Related Notes

- [[12-2 Practice]]
- [[MOC]]
