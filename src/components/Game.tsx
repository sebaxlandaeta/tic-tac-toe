import { useEffect } from "react";
import Board from "./Board";
import Header from "./Header";
import PlayerTurn from "./PlayerTurn";
import { ScoreCard } from "./ScoreCard";
import { GameButton } from "./GameButton";
import { useGame } from "../hooks/useGame";
import { SCORE_CARDS } from "../utils/constans";
import { WinnerModal } from "./ModalWinner";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function Game() {
  const { game, updateBoard, resetGame, resetScores } = useGame();
  const [isDark, setIsDark] = useLocalStorage("ThemeIsDark", true);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <div className="min-h-dvh w-full bg-slate-100 text-slate-900 dark:bg-[#091120] dark:text-slate-100 transition-colors flex items-center justify-center">
      <main className="w-full max-w-104 min-h-dvh sm:min-h-0 flex flex-col justify-center gap-3.5 sm:gap-4 px-5 sm:px-6 pt-5 sm:pt-6 pb-[calc(1.75rem+env(safe-area-inset-bottom))] sm:pb-6 overflow-y-auto overflow-x-hidden  border border-slate-300 dark:border-gray-800 rounded-3xl">
        <Header
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />
        <section className="grid grid-cols-3 gap-2 sm:gap-2.5 shrink-0 w-full">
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
        <section className="flex items-center justify-between px-0.5 shrink-0 w-full">
          <PlayerTurn
            turn={game.turn}
            winner={game.winner}
            isDraw={game.isDraw}
          />
        </section>
        <section className="bg-white dark:bg-[#101a2d] border border-slate-200 dark:border-white/10 rounded-2xl p-2.5 sm:p-3 shadow-xl dark:shadow-2xl shadow-slate-900/5 dark:shadow-black/40 shrink-0 w-full">
          <Board
            game={game}
            onUpdate={updateBoard}
          />
        </section>
        <section className="grid grid-cols-2 gap-2.5 shrink-0 w-full pt-0.5">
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
    </div>
  );
}
