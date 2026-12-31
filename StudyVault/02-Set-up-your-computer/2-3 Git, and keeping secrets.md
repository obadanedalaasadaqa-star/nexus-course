---
module: set-up-your-computer
path: backend/.gitignore
keywords: nexus, chapter-2
---

# Git, and keeping secrets

#module-set-up-your-computer

## Git in three words

- **Repository**: a project folder that Git watches.
- **Commit**: one saved version, with a message.
- **Push**: send your commits to GitHub.

## What Git must not save

`backend/.gitignore`

```js
node_modules/
.env
dist/
.env.test
public/pos/
```

- `node_modules/`: libraries; npm downloads them again from package.json
- `.env`: the real secrets on this computer
- `dist/`: files made by a build tool
- `.env.test`: settings for the test database
- `public/pos/`: the built till page; it is made again from the code

## A template without secrets

We do commit `.env.example`. It has the names of the settings, but no real values, so a new teammate knows what to fill in.

## The check at the start

Online, the server refuses to run with a weak secret. This is the start of the check:

`backend/src/index.js`

```js
const problem = jwtSecretProblem(process.env);
```

- `jwtSecretProblem`: a function in `lib/startupChecks.js`; it returns a text when something is wrong
- `process.env`: all the settings: from `.env` on your computer, or from the host online
- `problem`: holds that text, or nothing when all is fine

> [!warning] If a secret ever lands on GitHub, replace it. Deleting the file does not remove it from the history.

## Related Notes

- [[2-3 Practice]]
- [[MOC]]
