import type { Cell } from '../types/game'

function Square({ value, onSquareClick }: { value: Cell; onSquareClick: () => void }) {
  return (
    <button
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        backgroundColor: '#fff',
        border: '1px solid #999',
        outline: 0,
        borderRadius: 0,
        fontSize: '1rem',
        fontWeight: 'bold',
        width: '2.5rem',
        height: '2.5rem',
      }}
      onClick={onSquareClick}
    >
      {value}
    </button>
  )
}

export default Square