---
module: spending-and-budgets
keywords: practice, chapter-8
---

# Trends: numbers people understand: practice

#practice #module-spending-and-budgets

## Related Concepts

- [[8-2 Trends numbers people understand]]

## Question 1 [recall]

> Last month 0 JD, this month 15 JD. What do we show?

> [!answer]- View answer
> **New** There is no percent from zero.

## Question 2 [recall]

> Why does the label say “vs all of November”?

> [!answer]- View answer
> **This month is not finished, and we say openly what we compare** A part against a whole can look better than it is.

## Question 3 [recall]

> Why is there a + or −, and not only a colour?

> [!answer]- View answer
> **So that people who cannot tell the colours apart can read it** Never use only colour to say something.

## Question 4 [analysis]

> Where is the percent worked out?

> [!answer]- View answer
> In the app, in a small file without any widgets. The server sends the totals, and the app compares them. Proof: `flutter_app/lib/core/trends.dart`

## Question 5 [analysis]

> Which package draws the charts?

> [!answer]- View answer
> fl_chart, a common chart package for Flutter. The colours come from our own design. Proof: `flutter_app/pubspec.yaml`

## Question 6 [analysis]

> Can the app predict what I will spend?

> [!answer]- View answer
> No, we did not build a prediction. We show what really happened, and budgets warn you early. Proof: `flutter_app/lib/screens/trends_screen.dart`
