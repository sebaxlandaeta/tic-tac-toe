import Board from "./Board";
import Header from "./Header";
import Scores from "./Scores";
import PlayerTurn from "./PlayerTurn";
import GameButtons from "./GameButtons";
import { useGame } from "../hooks/useGame";

export default function Game() {
  const {
    board,
    turn,
    winner,
    isDraw,
    scores,
    updateBoard,
    resetGame,
    resetScores,
  } = useGame();
  return (
    <main className="h-screen w-full max-w-md mx-auto flex flex-col justify-center px-5 py-3">
      <Header />
      <section className="grid grid-cols-3 gap-2.5 mb-4 shrink-0">
        <Scores
          x={scores.x}
          o={scores.o}
          draws={scores.draws}
        />
      </section>
      <section className="flex items-center justify-between mb-3 px-1 shrink-0">
        <PlayerTurn
          turn={turn}
          winner={winner}
          isDraw={isDraw}
        />
      </section>
      <section className="bg-[#101a2d] border border-white/5 rounded-2xl p-3 shadow-2xl shadow-black/30 shrink-0">
        <Board
          winner={winner}
          turn={turn}
          board={board}
          isDraw={isDraw}
          scores={scores}
          onUpdate={updateBoard}
          onReset={resetGame}
          onResetScores={resetScores}
        />
      </section>
      <section className="mt-3 grid grid-cols-2 gap-2 shrink-0">
        <GameButtons
          onResetGame={resetGame}
          onResetScores={resetScores}
          board={board}
          scores={scores}
        />
      </section>
    </main>
  );
}
