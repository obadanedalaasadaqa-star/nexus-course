---
module: the-flutter-app
keywords: practice, chapter-6
---

# Everything is a widget: practice

#practice #module-the-flutter-app

## Related Concepts

- [[6-1 Everything is a widget]]

## Question 1 [recall]

> What is a widget?

> [!answer]- View answer
> **Any piece of the screen, even empty space** Text, rows, spaces and whole screens are all widgets.

## Question 2 [recall]

> Which widget puts things under each other?

> [!answer]- View answer
> **Column** Column goes down, Row goes to the side.

## Question 3 [recall]

> Why is the text not written directly in the screen?

> [!answer]- View answer
> **So the app can show it in English or Arabic** The screen uses a name, and l10n gives the right language.

## Question 4 [analysis]

> Does the app work on Android?

> [!answer]- View answer
> The code is made for both, but we only tested and released it on iPhone. We would need to test Android before we can promise it. Proof: `flutter_app/lib/main.dart`

## Question 5 [analysis]

> How did you do the Arabic version?

> [!answer]- View answer
> All texts are in two lists, English and Arabic. The app picks one, and Flutter turns the screen from right to left. Numbers such as prices stay readable. Proof: `flutter_app/lib/core/l10n.dart`

## Question 6 [analysis]

> How do you keep the design the same on all screens?

> [!answer]- View answer
> Colours and text styles are in the core folder, and the screens only use their names. When we change one there, every screen changes. Proof: `flutter_app/lib/core/design.dart`
