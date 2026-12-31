---
module: the-flutter-app
path: flutter_app/lib/widgets/refund_tag.dart
keywords: nexus, chapter-6
---

# Everything is a widget

#module-the-flutter-app

## A whole widget

`flutter_app/lib/widgets/refund_tag.dart`

```dart
class RefundTag extends StatelessWidget {
  final Color color;
  final bool full;
```

- `class RefundTag`: the name of our own new block
- `extends StatelessWidget`: it is a widget, and it does not change by itself
- `final Color color`: a value it receives from outside. **final** means: it is set once
- `final bool full`: yes or no: was all the money returned, or only a part?

## What it draws

`flutter_app/lib/widgets/refund_tag.dart`

```dart
child: Text(full ? context.l10n.receiptRefunded : context.l10n.receiptPartlyRefunded,
    style: NxType.body(12, weight: FontWeight.w700, color: color)),
```

- `full ? A : B`: if `full` is true use A, otherwise B
- `context.l10n`: the texts in the language of the app
- `NxType.body(12, …)`: our own text style, size 12. All text styles are in `core/design.dart`

## Where things live

- `flutter_app/lib/screens/`: whole screens, such as `dashboard_screen.dart`.
- `flutter_app/lib/widgets/`: smaller pieces that several screens use.
- `flutter_app/lib/core/`: things without a picture, such as the connection to the server, and the design rules.
- `flutter_app/lib/l10n/`: all texts, in English and Arabic.
- `flutter_app/lib/main.dart`: the start of the app.

## Related Notes

- [[6-1 Practice]]
- [[MOC]]
