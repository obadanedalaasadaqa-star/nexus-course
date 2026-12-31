---
module: set-up-your-computer
path: server/src/app.js
keywords: nexus, chapter-2
---

# Your first server

#module-set-up-your-computer

## A request and a response

Your browser asks for an address. The server runs the function for that address and sends an answer. Most of our answers are **JSON**, which looks like this: `{ "ok": true }`.

## Describe the server

This is the whole `app.js` of your first server:

`mini-nexus/server/src/app.js`

```js
const express = require('express');

function createApp() {
  const app = express();
  app.use(express.json({ limit: '50kb' }));

  app.get('/api/health', (req, res) => res.json({ ok: true, name: 'mini-nexus' }));
  return app;
}

module.exports = { createApp };
```

- `require('express')`: brings in the Express library from `node_modules`
- `function createApp()`: a function that builds one server and returns it
- `express.json({ limit: '50kb' })`: turns the JSON that arrives into a JavaScript object, and refuses anything larger than 50 kb
- `app.get('/api/health', …)`: when someone reads this address, run this function
- `(req, res) => …`: a short way to write a function; it gets the request and the response
- `res.json( )`: sends the answer as JSON
- `module.exports`: lets other files use `createApp`

## Start the server

And this is `server.js`:

`mini-nexus/server/src/server.js`

```js
// Starts the server. app.js describes it, so tests can use the app without starting this file.
const { createApp } = require('./app');

const port = process.env.PORT || 3000;
createApp().listen(port, () => console.log(`Mini-Nexus is running: http://localhost:${port}/api/health`));
```

- `require('./app')`: the `./` means: our own file, next to this one
- `process.env.PORT || 3000`: the port from the settings, or 3000
- `.listen(port, …)`: opens the door and waits for requests
- `console.log( )`: prints a line in the terminal, so you know it worked

## The same line in the real Nexus

The real backend uses port 3001:

`backend/src/index.js`

```js
const PORT = process.env.PORT || 3001;
```

- `process.env.PORT`: on Render, the hosting service chooses the port and puts it here
- `|| 3001`: on our own computers nothing is set, so we use 3001

## Related Notes

- [[2-2 Practice]]
- [[MOC]]
