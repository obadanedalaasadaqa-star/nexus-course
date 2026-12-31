---
module: the-till-nexus-pos-
path: backend/pos/src/main.jsx
keywords: nexus, chapter-10
---

# A till in the browser

#module-the-till-nexus-pos-

## Where is the till?

- `backend/pos/src/screens/`: the screens, such as `Sell.jsx` and `Refund.jsx`.
- `backend/pos/src/lib/`: the rules without a screen, such as `bill.js` and `totals.js`.
- `backend/src/routes/posBills.js`: the server side of a sale.
- The finished till is served by the same backend, at `/pos`.

## The start of a React app

`backend/pos/src/main.jsx`

```jsx
createRoot(document.getElementById('root')).render(<App />);
```

- `getElementById('root')`: an empty box in the HTML page
- `<App />`: our own component. It looks like HTML, but it is JavaScript (JSX)
- `render`: draw it into the box

## Rules without a screen

`backend/pos/src/lib/bill.js`

```js
export const liveLines = (bill) => bill.lines.filter((l) => !l.voided);
```

- `voided`: a line that the cashier crossed out
- `filter`: keep only the lines that still count
- `no React here`: so a test can check it in milliseconds

## In your mini till

You do not need React for a small page. The function `draw()` does the same job by hand: it draws the whole bill again after each change. When a page grows, React does this faster and with less code.

## Related Notes

- [[10-1 Practice]]
- [[MOC]]
