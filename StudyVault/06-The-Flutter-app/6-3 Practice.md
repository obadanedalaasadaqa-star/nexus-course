---
module: the-flutter-app
keywords: practice, chapter-6
---

# The app talks to the server: practice

#practice #module-the-flutter-app

## Related Concepts

- [[6-3 The app talks to the server]]

## Question 1 [recall]

> How many files in Nexus talk to our server with requests?

> [!answer]- View answer
> **One: api_client.dart** One door. The token, the address and the errors are handled there.

## Question 2 [recall]

> What is JSON?

> [!answer]- View answer
> **Text in a form that every language can read** The server writes it in JavaScript, and the app reads it in Dart.

## Question 3 [recall]

> The phone has no internet. What does Nexus do?

> [!answer]- View answer
> **Shows the saved copy and says that you are offline** Useful, and honest.

## Question 4 [analysis]

> What does the app do when the token is too old?

> [!answer]- View answer
> The server answers 401. The app then signs out and shows the sign-in screen, with a clear reason. Proof: `flutter_app/lib/core/auth_provider.dart`

## Question 5 [analysis]

> How long does the app wait for an answer?

> [!answer]- View answer
> Fifteen seconds for normal requests, and longer for AI requests. After that, it shows a message instead of waiting forever. Proof: `flutter_app/lib/core/api_client.dart`

## Question 6 [analysis]

> What happens to the saved copy when you sign out?

> [!answer]- View answer
> It is deleted, so the next person who uses the phone does not see your receipts. Proof: `flutter_app/lib/core/offline_cache.dart`
