---
module: the-flutter-app
path: flutter_app/lib/core/api_client.dart
keywords: nexus, chapter-6
---

# The app talks to the server

#module-the-flutter-app

## The token goes into every request

`flutter_app/lib/core/api_client.dart`

```dart
if (token != null) h['Authorization'] = 'Bearer $token';
```

- `if (token != null)`: only when somebody is signed in
- `h['Authorization']`: the part of the request where the server looks for the token
- `'Bearer $token'`: the word Bearer, then the token. `$token` puts the value into the text

## From JSON to a receipt

`flutter_app/lib/core/receipt_model.dart`

```dart
totalAmount: (json['totalAmount'] as num).toDouble(),
refundedAmount: (json['refundedAmount'] as num?)?.toDouble() ?? 0,
```

- `as num`: it must be a number
- `.toDouble()`: 4 and 4.0 should be the same kind of number
- `num?`: a number, or nothing
- `?? 0`: when nothing came, use 0. So older receipts still work

## Two kinds of problems

`flutter_app/lib/core/api_client.dart`

```dart
bool get isNoConnection => statusCode == null && !fromServer && this is! SessionLockedException;
```

- `statusCode == null`: no answer came at all
- `!fromServer`: the message is not from our server
- `is!`: and it is not the Face ID lock
- `=> …`: true only when all three are true. Then the app shows the saved copy

## The four faces, in your mini app

`mini-nexus/app/lib/home_screen.dart`

```dart
if (receipts.isEmpty) const Padding(padding: EdgeInsets.all(32), child: Text('No receipts yet.', textAlign: TextAlign.center)),
for (final r in receipts)
```

- `if (receipts.isEmpty)`: nothing yet: show a friendly text
- `for (final r in receipts)`: one line for each receipt

## Related Notes

- [[6-3 Practice]]
- [[MOC]]
