import Board from "./Board";
import { useGame } from "../hooks/useGame";

export default function Game() {
  const { board, turn, winner, isDraw, scores, updateBoard, resetGame } =
    useGame();
  return (
    <>
      <Board
        winner={winner}
        turn={turn}
        board={board}
        isDraw={isDraw}
        scores={scores}
        onUpdate={updateBoard}
        onReset={resetGame}
      />
    </>
  );
}
