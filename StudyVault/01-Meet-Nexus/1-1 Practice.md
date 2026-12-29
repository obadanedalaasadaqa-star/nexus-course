---
module: meet-nexus
keywords: practice, chapter-1
---

# What Nexus is, and who it is for: practice

#practice #module-meet-nexus

## Related Concepts

- [[1-1 What Nexus is, and who it is for]]

## Question 1 [recall]

> What does the shopper type after paying?

> [!answer]- View answer
> **Nothing** The store sends everything. The shopper only shows a QR code.

## Question 2 [recall]

> A bill is 19.95 JD. How many lifetime points?

> [!answer]- View answer
> **19** Points count whole dinars, so the backend rounds down.

## Question 3 [recall]

> Why does the backend add the points, and not the app?

> [!answer]- View answer
> **People could change the app and give themselves points** Never trust the phone with something that has value.

## Question 4 [analysis]

> How is this different from a normal expense app?

> [!answer]- View answer
> A normal app waits for the user to type. In Nexus the store sends the receipt, so the data is complete and the user does no work. Proof: `backend/src/routes/posBills.js`

## Question 5 [analysis]

> Why would a shopper install it?

> [!answer]- View answer
> They get their receipts in one place and see their spending. They also collect points at each shop and spend them there on rewards. Proof: `backend/src/routes/posRewards.js`

## Question 6 [analysis]

> What if the shopper forgot their phone?

> [!answer]- View answer
> The POS prints the bill with a claim QR code. The shopper can scan it in the app later and get the receipt and its points, once, within 30 days. Proof: `backend/src/routes/posBills.js`

## Question 7 [analysis]

> What if a shop does not use Nexus?

> [!answer]- View answer
> The shopper can still add that receipt: by typing it or by taking a photo. These receipts earn no points, because no store confirmed them. Proof: `backend/src/routes/ownReceipts.js`
