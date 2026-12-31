---
module: spending-and-budgets
path: flutter_app/lib/core/trends.dart
keywords: nexus, chapter-8
---

# Trends: numbers people understand

#module-spending-and-budgets

## The change in percent

`flutter_app/lib/core/trends.dart`

```dart
double? percentChange(double current, double previous) {
  if (previous == 0) return current == 0 ? null : double.infinity;
  return (current - previous) / previous * 100;
}
```

- `double?`: a number, or nothing
- `previous == 0`: the special case first: you cannot divide by zero
- `A ? B : C`: if A is true then B, otherwise C
- `(current - previous) / previous * 100`: from 40 to 50 is +25

## From a number to a text

`flutter_app/lib/core/trends.dart`

```dart
if (pct == null) return '—';
if (pct.isInfinite) return (l10n ?? AppStrings.current).compareChangeNew;
```

- `'—'`: nothing to compare
- `isInfinite`: last month was zero, so there is no percent
- `compareChangeNew`: the word “New”, in English or Arabic

## Who does what

- **Database**: adds up the money.
- **Server**: puts it in order, month by month.
- **App**: works out the percent and draws it. The bars use a package called `fl_chart`.

The functions in `trends.dart` have no widgets inside. So we can test them quickly, without a screen.

## Related Notes

- [[8-2 Practice]]
- [[MOC]]
