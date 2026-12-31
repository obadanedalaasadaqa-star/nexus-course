---
module: accounts-and-security
path: backend/src/lib/token.js
keywords: nexus, chapter-5
---

# Staying signed in

#module-accounts-and-security

## Making a token

`backend/src/lib/token.js`

```js
return jwt.sign({ userId, tv: tokenVersion }, process.env.JWT_SECRET, { expiresIn: '7d', algorithm: 'HS256' });
```

- `jwt`: JSON Web Token: a common way to make a signed text
- `{ userId, tv }`: what is inside: who you are, and your token version
- `process.env.JWT_SECRET`: the secret from the `.env` file
- `expiresIn: '7d'`: after seven days you sign in again
- `'HS256'`: the way of signing. We accept only this one

## The check before every private route

`backend/src/middleware/auth.js`

```js
if (!authHeader?.startsWith('Bearer ')) {
  return res.status(401).json({ error: 'Unauthorized — no token' });
}
```

- `authHeader`: the app sends the token in a part of the request called Authorization
- `'Bearer '`: means: the person who carries this. The token follows after it
- `401`: we do not know who you are

## One number ends every session

`backend/src/lib/session.js`

```js
if (!row || row.tokenVersion !== s.tv) return null;
```

- `row`: your user in the database
- `row.tokenVersion`: the version now
- `s.tv`: the version inside the token
- `return null`: the token is old, so nobody is signed in

## The life of a session


## Where the token is kept

On the phone it is in the secure storage of the system (the Keychain on an iPhone), not in a normal file. The code is in `flutter_app/lib/core/secure_store.dart`.

## Related Notes

- [[5-2 Practice]]
- [[MOC]]
