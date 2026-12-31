---
module: accounts-and-security
path: backend/src/routes/auth.js
keywords: nexus, chapter-5
---

# Passwords we cannot read

#module-accounts-and-security

## Making the hash

`backend/src/routes/auth.js`

```js
const hashed = await bcrypt.hash(password, 12);
```

- `bcrypt`: a well-known library for passwords. Never invent your own
- `.hash(password, …)`: mixes the password with random text, called a salt. So two people with the same password get different hashes
- `12`: the cost. Each step up makes it twice as slow
- `await`: it takes a moment, so we wait

## Checking the password

`backend/src/routes/auth.js`

```js
const valid = await bcrypt.compare(password, user?.password ?? DUMMY);
```

- `bcrypt.compare`: hashes what you typed and compares it with the saved hash
- `user?.password`: the **?** means: if there is no user, do not crash, just give nothing
- `?? DUMMY`: if there is nothing, use a fake hash, so the server does the same work

## The rules for a new password

`backend/src/lib/password.js`

```js
{ test: (p) => p.length >= 8,          text: 'at least 8 characters' },
{ test: (p) => /[A-Z]/.test(p),        text: 'an uppercase letter' },
```

- `test: (p) => …`: a small function that says yes or no
- `/[A-Z]/`: a pattern: any capital letter
- `text`: the words for the message, so the user learns what is missing

There are three more rules: a lowercase letter, a number and a special character. The app shows the same list while you type.

## Hash or encryption?

- **Encryption** has a key. With the key, you can open it again.
- **A hash** has no key and no way back. For passwords we want a hash.

## Related Notes

- [[5-1 Practice]]
- [[MOC]]
