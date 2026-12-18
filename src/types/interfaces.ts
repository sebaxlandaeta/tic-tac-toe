export interface BoardProps {
  winner: string | null;
  turn: Turn | null;
  board: string[];
  isDraw: boolean;
  scores: Scores
  onReset: () => void;
  onResetScores: () => void
  onUpdate: (index: number) => void;
}

export interface SquareProps {
  value: string;
  onUpdate: () => void;
}
export interface PlayerTurnProps {
  turn: Turn | null;
  winner: string | null
  isDraw: boolean
}
export interface Scores {
  x: number;
  o: number;
  draws: number
}


export type Turn = "x" | "o";