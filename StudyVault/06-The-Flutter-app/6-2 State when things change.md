---
module: the-flutter-app
path: app/lib/sign_in_screen.dart
keywords: nexus, chapter-6
---

# State: when things change

#module-the-flutter-app

## State of one screen

`mini-nexus/app/lib/sign_in_screen.dart`

```dart
setState(() { busy = true; error = null; });
```

- `setState`: tells Flutter: something changed, call `build` again
- `() { … }`: a small function with the changes inside
- `busy = true`: now the button is off, so you cannot send the form twice

## State of the whole app

`flutter_app/lib/core/theme_provider.dart`

```dart
class ThemeProvider extends ChangeNotifier with WidgetsBindingObserver {
```

- `extends ChangeNotifier`: this class can ring the bell with `notifyListeners()`
- `with WidgetsBindingObserver`: it also hears when the phone itself changes from light to dark

## Put it above all screens

`flutter_app/lib/main.dart`

```dart
ChangeNotifierProvider<AuthProvider>.value(value: auth),
ChangeNotifierProvider<ThemeProvider>.value(value: theme),
```

- `ChangeNotifierProvider`: makes one object available for every widget below it
- `<AuthProvider>`: its type. A screen asks for it by this name
- `value: auth`: the one and only object. There are never two

## watch or read?

- **context.watch**: in `build`. Draw me again when it changes.
- **context.read**: in a button or a function. I need it once.

Why Provider and not something bigger? It is small, the Flutter team recommends it for simple apps, and it does all we need.

## Related Notes

- [[6-2 Practice]]
- [[MOC]]
