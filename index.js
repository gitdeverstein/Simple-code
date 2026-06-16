function sudoku(puzzle) {
  /**
   * Checks if placing a number in a specific position is valid according to Sudoku rules.
   */
  function isValid(board, row, col, num) {
    for (let i = 0; i < 9; i++) {
      // Check row
      if (board[row][i] === num) return false;
      // Check column
      if (board[i][col] === num) return false;
      // Check 3x3 box
      const startRow = 3 * Math.floor(row / 3);
      const startCol = 3 * Math.floor(col / 3);
      if (board[startRow + Math.floor(i / 3)][startCol + (i % 3)] === num) return false;
    }
    return true;
  }

  /**
   * Recursive backtracking function to solve the puzzle.
   */
  function solve(board) {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(board, row, col, num)) {
              board[row][col] = num;
              if (solve(board)) return true;
              board[row][col] = 0; // Backtrack
            }
          }
          return false; // No valid number found for this cell
        }
      }
    }
    return true; // All cells filled
  }

  // Create a deep copy to avoid mutating the original input
  const solved = puzzle.map(row => [...row]);
  solve(solved);
  return solved;
}

module.exports = sudoku;
