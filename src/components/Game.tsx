import Board from "./Board";
import Header from "./Header";
import { ScoreCard } from "./ScoreCard";
import PlayerTurn from "./PlayerTurn";
import { GameButton } from "./GameButton";
import { useGame } from "../hooks/useGame";
import { SCORE_CARDS } from "../utils/constans";
import { WinnerModal } from "./ModalWinner";

export default function Game() {
  const { game, updateBoard, resetGame, resetScores } = useGame();

  return (
    <main className="h-screen w-full max-w-md mx-auto flex flex-col justify-center px-5 py-3">
      <Header />
      <section className="grid grid-cols-3 gap-2.5 mb-4 shrink-0">
        {SCORE_CARDS.map((card) => (
          <ScoreCard
            key={card.id}
            subtitle={card.subtitle}
            label={card.label}
            value={card.getValue(game.scores)}
            variant={card.variant}
          />
        ))}
      </section>
      <section className="flex items-center justify-between mb-3 px-1 shrink-0">
        <PlayerTurn
          turn={game.turn}
          winner={game.winner}
          isDraw={game.isDraw}
        />
      </section>
      <section className="bg-[#101a2d] border border-white/5 rounded-2xl p-3 shadow-2xl shadow-black/30 shrink-0">
        <Board
          game={game}
          onUpdate={updateBoard}
        />
      </section>
      <section className="mt-3 grid grid-cols-2 gap-2 shrink-0">
        <GameButton
          btn={{
            label: "Nueva partida",
            variant: "blue",
            disabled: !game.board.some(Boolean),
            onClick: resetGame,
          }}
        />

        <GameButton
          btn={{
            label: "Restablecer Puntos",
            variant: "emerald",
            disabled: !Object.values(game.scores).some((n) => n > 0),
            onClick: resetScores,
          }}
        />
      </section>
      <WinnerModal
        winner={game.winner}
        isDraw={game.isDraw}
        onResetGame={resetGame}
        onResetScores={resetScores}
      />
    </main>
  );
}
