import type { Board, Cell } from '../types/game'

/**
 * Check if there's a winner in the current board state
 * @param squares The current board state
 * @returns The winning player ('X' or 'O') or null if no winner
 */
export function calculateWinner(squares: Board): Cell {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }

  return null
}

/**
 * Calculate the number of remaining turns in the current board
 * @param squares The current board state
 * @returns The number of empty cells (remaining turns)
 */
export function calculateTurns(squares: Board): number {
  return squares.filter((square) => !square).length
}

/**
 * Generate the current game status message
 * @param winner The winning player or null
 * @param turns The number of remaining turns
 * @param player The current player ('X' or 'O')
 * @returns The status message to display
 */
export function calculateStatus(winner: Cell, turns: number, player: 'X' | 'O'): string {
  if (!winner && !turns) return 'Draw'
  if (winner) return `Winner ${winner}`
  return `Next player: ${player}`
}
