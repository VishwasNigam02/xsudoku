# Sudoku Validator

A small React app that checks a Sudoku board for repeated numbers.

**Live demo:** https://xsudoku-beta.vercel.app

## Features

- Type numbers from 1 to 9 into a 9 x 9 board. Anything else is ignored.
- Validate checks every row, column and 3 x 3 box, and ignores empty cells.
- Every cell that takes part in a conflict is highlighted.
- Editing a cell removes the old result, so it never describes a changed board.
- Clear empties the board.
- Works on phones, tablets and desktops, and with a keyboard or screen reader.

"Sudoku is valid so far!" means that no number breaks the rules yet. It doesn't promise that an unfinished board can be solved.

## Built with

- React 18 (function component and `useState`)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xsudoku.git
cd xsudoku
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` keeps the board as a 2D array of nine rows, each with nine cells.
- `GROUPS` lists the positions in each of the 9 rows, 9 columns and 9 boxes, so one function can check all 27 the same way.
- `findConflicts` returns a `Set` of the conflicting cells. An empty set means the board is valid so far.
- `src/App.css` holds the styles.
