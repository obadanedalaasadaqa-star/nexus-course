---
module: put-it-online
keywords: practice, chapter-12
---

# Work together with Git: practice

#practice #module-put-it-online

## Related Concepts

- [[12-1 Work together with Git]]

## Question 1 [recall]

> Why do we not work directly on main?

> [!answer]- View answer
> **main must always work, because the online server uses it** Try things in a branch. There you can break everything.

## Question 2 [recall]

> What does git revert do?

> [!answer]- View answer
> **Makes a new commit that undoes an old one** Everybody can still see what happened.

## Question 3 [recall]

> A password was pushed to a public repository. What now?

> [!answer]- View answer
> **Change the password, because the old commit still has it** Assume that somebody has already copied it.

## Question 4 [analysis]

> Can we see the history?

> [!answer]- View answer
> Yes, the repository is public. The commit messages are short, and each one says what it does. Proof: `README.md`

## Question 5 [analysis]

> What if two people change the same line?

> [!answer]- View answer
> Git shows a conflict. We talk to each other, keep the right version, and run the tests again. Proof: `README.md`

## Question 6 [analysis]

> Is it not dangerous that the code is public?

> [!answer]- View answer
> The code is not the secret. Passwords and keys are not in the repository. They are in the settings of the server. Proof: `backend/.gitignore`
