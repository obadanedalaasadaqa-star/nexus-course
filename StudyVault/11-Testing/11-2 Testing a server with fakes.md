---
module: testing
path: backend/tests/store.test.js
keywords: nexus, chapter-11
---

# Testing a server with fakes

#module-testing

## A request in a test

`backend/tests/store.test.js`

```js
const res = await request(app).get('/api/store/me');
    expect(res.status).toBe(401);
```

- `request(app)`: a package called supertest. It talks to our server without a browser
- `.get(…)`: the same request as from the app
- `toBe(401)`: no key, no entry

## Clean up

`backend/tests/helpers.js`

```js
// test_<time><random>@nexus.test — matched by the cleanup SQL in the README.
function uniqueEmail() {
```

- `test_<time><random>`: each test makes its own user, so tests do not disturb each other
- `cleanup`: after the tests, these users are deleted

## In your mini project

Your tests are even simpler. Each test opens a **new database in memory** with `openDb()`, and it disappears at the end. And the fake AI goes in through `createApp({ db, ai })`. No special tool is needed.

## Related Notes

- [[11-2 Practice]]
- [[MOC]]
