import { checkWinner, checkDraw, createInitialGame } from "../utils/game";
import { INITIAL_SCORES } from "../utils/constans";
import type { Scores } from "../interfaces/game";
import { useLocalStorage } from "./useLocalStorage";

export  function useGame() {
  const [game, setGame] = useLocalStorage( 'GameStatus', createInitialGame());

  const updateBoard = (index: number) => {
    setGame((prev) => {
      if (prev.board[index] || prev.winner || prev.isDraw) return prev;

      const newBoard = [...prev.board];
      newBoard[index] = prev.turn;
      const newWinner = checkWinner(newBoard);
      if (newWinner) {
        const nextScores: Scores =
          newWinner === "x" || newWinner === "o"
            ? { ...prev.scores, [newWinner]: prev.scores[newWinner] + 1 }
            : prev.scores;

        return {
          ...prev,
          board: newBoard,
          winner: newWinner,
          scores: nextScores,
        };
      }

      if (checkDraw(newBoard)) {
        return {
          ...prev,
          board: newBoard,
          isDraw: true,
          scores: { ...prev.scores, draws: prev.scores.draws + 1 },
        };
      }

      return {
        ...prev,
        board: newBoard,
        turn: prev.turn === "x" ? "o" : "x",
      };
    });
  };

  const resetGame = () => {
    setGame((prev) => createInitialGame(prev.scores));
  };

  const resetScores = () => {
    setGame((prev) => ({
      ...prev,
      scores: { ...INITIAL_SCORES },
    }));
  };

  return {
    game,
    updateBoard,
    resetGame,
    resetScores,
  };
}