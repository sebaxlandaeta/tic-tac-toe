import { useState } from "react";
import { checkWinner, checkDraw } from "../utils/game";
import type { Turn, Scores } from "../types/interfaces";


export function useGame() {
    const [board, setBoard] = useState<string[]>(Array(9).fill(""));
    const [turn, setTurn] = useState<Turn>("x");
    const [winner, setWinner] = useState<string | null>(null);
    const [isDraw, setIsDraw] = useState<boolean>(false);
    const [scores, setScores] = useState<Scores>({ x: 0, o: 0, draws: 0 })
  
    const updateBoard = (index: number) => {
      if (board[index] || winner || isDraw) return;
  
      const newBoard = [...board];
      newBoard[index] = turn;
      setBoard(newBoard);
  
      const newWinner = checkWinner(newBoard);
      if (newWinner) {
        setWinner(newWinner);
        accumulateWins(newWinner);
        return;
      }
  
      if (checkDraw(newBoard)) {
        setIsDraw(true);
        accumulateDraws(true)
        return;
      }
  
      setTurn((prev) => (prev === "x" ? "o" : "x"));
    };

    const accumulateWins = (newWinner: string) => {
      if (newWinner === "x" || newWinner === "o") {
        setScores((prev) => ({
          ...prev,
          [newWinner]: prev[newWinner] + 1,
        }));
      }
    };

    const accumulateDraws = (draw: boolean) => {
      if (!draw) return;
      setScores((prev) => ({
        ...prev,
        draws: prev.draws + 1,
      }));
    };
  
    const resetGame = () => {
      setBoard(Array(9).fill(""));
      setTurn("x");
      setWinner(null);
      setIsDraw(false);
    };

    const resetScores = () => {
      setScores({
        x: 0,
        o: 0,
        draws: 0
      })
    };

    return {
        board,
        turn,
        winner,
        isDraw,
        scores,
        updateBoard,
        resetGame,
        resetScores
      
    }
}
