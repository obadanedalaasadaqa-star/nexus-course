---
module: put-it-online
path: README.md
keywords: nexus, chapter-12
---

# Work together with Git

#module-put-it-online

## The five commands

- `git switch -c my-change`: make a branch and go there.
- `git add file` and `git commit -m "…"`: save one step.
- `git push -u origin my-change`: send the branch to GitHub.
- `git switch main` and `git merge my-change`: bring it into main.
- `git revert ID`: undo one commit with a new commit.

## A conflict is not an accident

When two people change the same line, Git asks you which one is right. It shows both versions between `&lt;&lt;&lt;&lt;&lt;&lt;&lt;` and `&gt;&gt;&gt;&gt;&gt;&gt;&gt;`. Talk to the other person, keep the right lines, delete the signs, and commit.

## How it was in Nexus

We worked in phases. Each phase had a plan, its own branch, tests and a review. Only then did it go into `main`. In the history, you can read the whole story of the project, commit by commit.

## Related Notes

- [[12-1 Practice]]
- [[MOC]]
