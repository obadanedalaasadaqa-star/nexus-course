---
module: testing
path: app/test/widget_test.dart
keywords: nexus, chapter-11
---

# Testing the app, and a real bug

#module-testing

## The shape of a widget test

`mini-nexus/app/test/widget_test.dart`

```dart
testWidgets('the form refuses a receipt with no total', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: Scaffold(body: AddReceiptDialog())));
    await tester.enterText(find.byType(TextField).first, 'Book Cafe');
    await tester.tap(find.text('Save'));
    await tester.pump();
```

- `testWidgets`: a test that may use a screen
- `pumpWidget`: build this screen in memory
- `enterText`: type into the first field
- `pump`: draw the next picture

## The bug, exactly

In `Sell.jsx`, the new code used the JavaScript word `in` to look inside a value. But the value was sometimes a text, such as `"pay"`, and not an object. JavaScript then throws an error, and React removes the whole page. The fix was small. Finding it was the hard work.

## In the real app

- `flutter_app/test/trends_test.dart`: the maths of Trends.
- `flutter_app/test/arabic_screens_test.dart`: the screens in Arabic.
- `flutter_app/test/offline_test.dart`: the app without internet.
- `flutter_app/test/no_hardcoded_strings_test.dart`: no text was forgotten in the translation.

## Related Notes

- [[11-3 Practice]]
- [[MOC]]
