
import type { Scores, Turn } from "./game";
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

export interface GameButtonsProps {
  board: (string | null)[];
  scores: Scores;
  onResetGame: () => void;
  onResetScores: () => void;
}

export interface PlayerTurnProps {
  turn: Turn | null;
  winner: string | null
  isDraw: boolean
}

export interface ScoresProps {
  x: number;
  o: number;
  draws: number;
}

export interface SquareProps {
  value: string;
  onUpdate: () => void;
}
