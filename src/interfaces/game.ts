import type { ScoreCardProps } from "./components-props";

export interface GameState {
  board: string[];
  turn: Turn;
  winner: string | null;
  isDraw: boolean;
  scores: Scores;
}

export interface Scores {
  x: number;
  o: number;
  draws: number
}

export interface ScoreCardItem {
  id: string;
  subtitle: string;
  label: string;
  variant: ScoreCardProps["variant"];
  getValue: (scores: Scores) => number;
}

export type Turn = "x" | "o";