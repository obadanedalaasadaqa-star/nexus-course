---
module: set-up-your-computer
path: backend/package.json
keywords: nexus, chapter-2
---

# Your tools and the terminal

#module-set-up-your-computer

## What each tool does

- **Node.js** runs JavaScript on your computer. The Nexus backend is a Node program.
- **npm** comes with Node. It downloads the code libraries a project needs.
- **VS Code** is a text editor for code. It has a terminal inside it.
- **Git** saves versions of your work, so you can always go back.

## The project’s ID card

Every Node project has a `package.json`. This part is from the real Nexus backend:

`backend/package.json`

```js
"scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js",
    "test": "jest --runInBand",
```

- `"scripts"`: a list of short names for commands
- `"dev"`: you run it with `npm run dev`. **nodemon** restarts the server each time you save a file.
- `"start"`: the plain way to start. The online server uses this one.
- `"test"`: `npm test` runs all the backend tests. **runInBand** means one test file after another.

## The code Nexus borrows

The same file lists the libraries we use, with their versions:

`backend/package.json`

```js
"bcryptjs": "^2.4.3",
```

- `"bcryptjs"`: the library that hides passwords; you will use it in Chapter 5
- `^2.4.3`: version 2.4.3 or a newer one that still starts with 2

You type `npm install`, and npm reads this list and downloads everything into a folder called `node_modules`.

> [!warning] Never edit files inside `node_modules`. npm rebuilds that folder, so your change would disappear.

## Related Notes

- [[2-1 Practice]]
- [[MOC]]
