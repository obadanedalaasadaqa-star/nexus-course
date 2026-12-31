---
module: the-backend
keywords: practice, chapter-4
---

# The database and SQL: practice

#practice #module-the-backend

## Related Concepts

- [[4-2 The database and SQL]]

## Question 1 [recall]

> What is a primary key?

> [!answer]- View answer
> **A value that is different in every row** With it, we can always find exactly one row.

## Question 2 [recall]

> How do we stop SQL injection?

> [!answer]- View answer
> **We send values separately from the SQL text** Then a value can never become a command.

## Question 3 [recall]

> What does an index do?

> [!answer]- View answer
> **Helps the database find rows quickly** It is like the index of a book.

## Question 4 [analysis]

> What is Prisma, and why do you also write raw SQL?

> [!answer]- View answer
> Prisma lets us read and write rows with JavaScript. For work that must happen together, like a sale, or for totals, one SQL statement is faster and safer, so we write it ourselves. Proof: `backend/src/lib/billQueries.js`

## Question 5 [analysis]

> How do you change a table when users already exist?

> [!answer]- View answer
> We only add: a new column with IF NOT EXISTS and a safe default. The file runs on every start, and old rows keep working. Proof: `backend/src/lib/schema.js`

## Question 6 [analysis]

> Which index did you add, and why?

> [!answer]- View answer
> One on the user and the date of a receipt. The app always asks for the newest receipts of one user, so the database finds them directly. Proof: `backend/src/lib/schema.js`
