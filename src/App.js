import { useState } from "react";
import "./App.css";

const NUMBERS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const EMPTY_BOARD = NUMBERS.map(() => NUMBERS.map(() => ""));

// Every group of nine [row, column] positions that may not repeat a number
const ROWS = NUMBERS.map((row) => NUMBERS.map((col) => [row, col]));
const COLUMNS = NUMBERS.map((col) => NUMBERS.map((row) => [row, col]));
const BOXES = NUMBERS.map((box) =>
  NUMBERS.map((cell) => [
    Math.floor(box / 3) * 3 + Math.floor(cell / 3),
    (box % 3) * 3 + (cell % 3),
  ])
);
const GROUPS = [...ROWS, ...COLUMNS, ...BOXES];

const getKey = (row, col) => `${row}-${col}`;

// Returns the keys of all cells that share their number with another cell
// in the same row, column or box. Empty cells are ignored.
const findConflicts = (board) => {
  const conflicts = new Set();

  GROUPS.forEach((group) => {
    group.forEach(([row, col]) => {
      const value = board[row][col];
      const matches = group.filter(([r, c]) => board[r][c] === value);
      if (value && matches.length > 1) conflicts.add(getKey(row, col));
    });
  });

  return conflicts;
};

function App() {
  const [board, setBoard] = useState(EMPTY_BOARD);
  // A Set of cell keys, or null while the board hasn't been validated
  const [conflicts, setConflicts] = useState(null);

  const handleChange = (row, col, value) => {
    if (!/^[1-9]?$/.test(value)) return;

    setBoard((prevBoard) =>
      prevBoard.map((cells, r) =>
        r === row ? cells.map((cell, c) => (c === col ? value : cell)) : cells
      )
    );
    // The last result no longer describes this board
    setConflicts(null);
  };

  const handleClear = () => {
    setBoard(EMPTY_BOARD);
    setConflicts(null);
  };

  return (
    <main className="card">
      <h1>Sudoku Validator</h1>
      <p className="subtitle">Enter numbers 1–9 and validate the board.</p>
      <div className="board" role="group" aria-label="Sudoku board">
        {board.map((cells, row) =>
          cells.map((value, col) => {
            const isConflict = Boolean(conflicts?.has(getKey(row, col)));

            return (
              <input
                key={getKey(row, col)}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                className={isConflict ? "cell invalid" : "cell"}
                aria-label={`Row ${row + 1}, column ${col + 1}`}
                aria-invalid={isConflict}
                value={value}
                onChange={(event) => handleChange(row, col, event.target.value)}
                // Selects the number, so typing a new one replaces it
                onClick={(event) => event.target.select()}
              />
            );
          })
        )}
      </div>
      <div className="actions">
        <button
          type="button"
          className="validate-button"
          onClick={() => setConflicts(findConflicts(board))}
        >
          Validate
        </button>
        <button type="button" className="clear-button" onClick={handleClear}>
          Clear
        </button>
      </div>
      <div className="message" role="status">
        {conflicts && (
          <p>
            <span aria-hidden="true">{conflicts.size > 0 ? "❌" : "✅"}</span>{" "}
            {conflicts.size > 0
              ? "Invalid Sudoku! Conflicts found."
              : "Sudoku is valid so far!"}
          </p>
        )}
      </div>
    </main>
  );
}

export default App;
