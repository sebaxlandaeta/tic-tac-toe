import { WINNING_LINES } from "./constans";
import { INITIAL_SCORES } from "./constans";
import type { Scores, GameState } from "../interfaces/game";

export const checkWinner = (board: string[]): string | null => {
  for (const [a, b, c] of WINNING_LINES) {
    if (
      board[a] && 
      board[a] === board[b] && 
      board[a] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
};

export const checkDraw = (board: string[]): boolean => {
  return board.every((square) => square !== "");
};


export const createInitialGame = (scores: Scores = INITIAL_SCORES): GameState => ({
  board: Array(9).fill(""),
  turn: "x",
  winner: null,
  isDraw: false,
  scores,
});

export const concatZero = (number: number) => {
  return number < 10 ? `0${number}` : number
}