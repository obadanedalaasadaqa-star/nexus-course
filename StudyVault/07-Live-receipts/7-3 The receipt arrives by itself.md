---
module: live-receipts
path: backend/src/lib/realtime.js
keywords: nexus, chapter-7
---

# The receipt arrives by itself

#module-live-receipts

## Who may connect?

`backend/src/lib/realtime.js`

```js
if (!s) return next(new Error('unauthorized'));
```

- `s`: the session that belongs to the token. It is the same check as for normal requests
- `next(new Error(…))`: refuse the connection. The app then signs out

## Into the room

`backend/src/lib/realtime.js`

```js
socket.join(`user:${socket.data.userId}`);
```

- `socket`: one open line, to one phone
- `join`: enter a room
- `socket.data.userId`: the id from the checked token. The phone cannot choose another room

## After saving

`backend/src/lib/receiptInsert.js`

```js
emitToUser(receipt.userId, 'receipt:new', {
```

- `receipt.userId`: the owner of the receipt
- `'receipt:new'`: the name of the event. The app listens for exactly this name
- `{ … }`: the receipt and the new points, so the app can show them at once

## On the phone

`flutter_app/lib/core/realtime_service.dart`

```dart
socket.on('connect', (_) => _onConnect(socket));
```

- `socket.on('connect', …)`: when the line is open
- `_onConnect`: after a lost connection, it loads the lists again, so nothing is missing

## The live messages

- `receipt:new`: a new receipt.
- `receipt:refunded`: a shop gave money back, so the app loads the list again.
- `budget:alert`: a budget is nearly used up, or over.
- `loyalty:request`: a shop asks if you want to use your points.

> [!warning] Live messages arrive only while the app is open. Notifications for a closed app are not built. Say this honestly when they ask.

## Related Notes

- [[7-3 Practice]]
- [[MOC]]
