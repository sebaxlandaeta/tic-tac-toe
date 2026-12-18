export interface BoardProps {
  winner: string | null;
  turn: Turn | null;
  board: string[];
  isDraw: boolean;
  onReset: () => void;
  onUpdate: (index: number) => void;
}

export interface SquareProps {
  value: string;
  onUpdate: () => void;
}
export interface PlayerTurnProps {
  turn: Turn | null;
}

export type Turn = "x" | "o";