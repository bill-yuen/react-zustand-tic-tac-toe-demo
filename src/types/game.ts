export type Cell = "X" | "O" | null;
export type Board = Cell[];

export interface GameState {
  history: Board[];
  currentMove: number;
}

export interface GameActions {
  setHistory: (nextHistory: ((history: Board[]) => Board[]) | Board[]) => void;
  setCurrentMove: (
    nextCurrentMove: ((currentMove: number) => number) | number
  ) => void;
}
