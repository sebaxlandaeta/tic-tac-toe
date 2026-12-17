import { useState } from "react";
import { checkWinner, checkDraw } from "../utils/game";
import type { Turn } from "../types/interfaces";
import Board from "./Board";

export default function Game() {
  const [board, setBoard] = useState<string[]>(Array(9).fill(""));
  const [turn, setTurn] = useState<Turn>("x");
  const [winner, setWinner] = useState<string | null>(null);
  const [isDraw, setIsDraw] = useState<boolean>(false);

  const updateBoard = (index: number) => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
      return;
    }

    if (checkDraw(newBoard)) {
      setIsDraw(true);
      return;
    }

    setTurn((prev) => (prev === "x" ? "o" : "x"));
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setTurn("x");
    setWinner(null);
    setIsDraw(false);
  };

  return (
    <Board
      winner={winner}
      turn={turn}
      board={board}
      isDraw={isDraw}
      onUpdate={updateBoard}
      onReset={resetGame}
    />
  );
}
