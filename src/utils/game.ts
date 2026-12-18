import { WINNING_LINES } from "./constans";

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

export const concatZero = (number: number) => {
  return number < 10 ? `0${number}` : number
}