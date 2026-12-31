---
module: live-receipts
keywords: practice, chapter-7
---

# The receipt arrives by itself: practice

#practice #module-live-receipts

## Related Concepts

- [[7-3 The receipt arrives by itself]]

## Question 1 [recall]

> What is the difference between a request and a socket?

> [!answer]- View answer
> **With a socket the line stays open, so the server can speak first** That is why the receipt arrives without a refresh.

## Question 2 [recall]

> How does a receipt reach only the right person?

> [!answer]- View answer
> **Each user has a private room** The room comes from the checked token.

## Question 3 [recall]

> The phone was offline during the sale. Is the receipt lost?

> [!answer]- View answer
> **No, the app loads it from the server later** It was saved first. The live message is only the fast way.

## Question 4 [analysis]

> Why not ask the server every few seconds?

> [!answer]- View answer
> That would be many useless requests, and the receipt would still come late. With an open line, it arrives at once, and only when there is something new. Proof: `backend/src/lib/realtime.js`

## Question 5 [analysis]

> Do I get a notification when the app is closed?

> [!answer]- View answer
> No, not yet. Live messages arrive while the app is open. After that, you see the receipt when you open the app. Push notifications are a possible next step. Proof: `flutter_app/lib/core/realtime_service.dart`

## Question 6 [analysis]

> Would this work with two servers?

> [!answer]- View answer
> Not as it is now, because the rooms are in the memory of one server. With two servers, they would need a shared channel, such as Redis. For our size, one server is enough. Proof: `backend/src/lib/realtime.js`
