---
module: the-flutter-app
keywords: practice, chapter-6
---

# State: when things change: practice

#practice #module-the-flutter-app

## Related Concepts

- [[6-2 State when things change]]

## Question 1 [recall]

> What is state?

> [!answer]- View answer
> **What the app remembers right now** For example: the points, the text in a field, or whether it is loading.

## Question 2 [recall]

> The value changed, but the screen did not. What is missing?

> [!answer]- View answer
> **setState or notifyListeners** Without them, Flutter does not know that it must draw again.

## Question 3 [recall]

> Who is signed in? Where does Nexus keep that?

> [!answer]- View answer
> **In one AuthProvider for the whole app** Many screens need it, so it is in one place.

## Question 4 [analysis]

> Why Provider, and not Bloc or Riverpod?

> [!answer]- View answer
> Provider is small and easy to explain, and our shared state is simple. A bigger tool would add more code without a benefit for this app. Proof: `flutter_app/lib/main.dart`

## Question 5 [analysis]

> What is the difference between watch and read?

> [!answer]- View answer
> With watch, the widget is drawn again when the value changes. With read, it gets the value once. We use watch in build and read in buttons. Proof: `flutter_app/lib/screens/dashboard_screen.dart`

## Question 6 [analysis]

> What happens to the screen when the user signs out?

> [!answer]- View answer
> AuthProvider sets the user to nobody and tells its listeners. The app watches it, so it shows the sign-in screen. Proof: `flutter_app/lib/core/auth_provider.dart`
