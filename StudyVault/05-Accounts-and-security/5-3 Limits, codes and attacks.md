---
module: accounts-and-security
path: backend/src/lib/rateLimit.js
keywords: nexus, chapter-5
---

# Limits, codes and attacks

#module-accounts-and-security

## The limit for logins

`backend/src/lib/rateLimit.js`

```js
login:      { windowMs: 15 * MIN, limit: 10, byUser: false, skipSuccessfulRequests: true,
```

- `windowMs: 15 * MIN`: count during 15 minutes
- `limit: 10`: the eleventh wrong try gets the answer 429
- `byUser: false`: counted for each internet address, because nobody is signed in yet
- `skipSuccessfulRequests`: a right login does not count

## The rules of a code

`backend/src/lib/verification.js`

```js
const CODE_TTL_MS     = 10 * 60 * 1000; // code valid for 10 minutes
const RESEND_WAIT_MS  = 60 * 1000;      // at most one new code per minute
const MAX_ATTEMPTS    = 5;
```

- `CODE_TTL_MS`: TTL means “time to live”, in milliseconds: 10 × 60 × 1000
- `RESEND_WAIT_MS`: so nobody can fill your inbox
- `MAX_ATTEMPTS`: five tries, then you need a new code

## A code is hashed too

`backend/src/lib/verification.js`

```js
return crypto.createHash('sha256').update(`${userId}:${code}`).digest('hex');
```

- `createHash('sha256')`: a fast hash. It is enough here, because the code dies after ten minutes and five tries
- `'${userId}:${code}'`: the user id is mixed in, so the same code gives a different hash for each user
- `digest('hex')`: the result as text

## Other walls in Nexus

- Shops sign in with their own staff accounts. A shopper’s token never works at the till.
- Passwords, codes and keys are never written to the log.
- The server refuses to start online when the secret is missing or too short.
- Requests that change important data have their own limits.

## Related Notes

- [[5-3 Practice]]
- [[MOC]]
