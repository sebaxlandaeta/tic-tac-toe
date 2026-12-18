import type { GameButtonsProps } from "../interfaces/props";

export default function GameButtons({
  board,
  scores,
  onResetGame,
  onResetScores,
}: GameButtonsProps) {
  const canResetGame = board.some(Boolean);
  const canResetScores = Object.values(scores).some((n) => n > 0);

  const baseBtn =
    "py-3 rounded-xl font-semibold text-sm transition shadow-lg cursor-pointer disabled:opacity-40 disabled:pointer-events-none";

  return (
    <>
      <button
        type="button"
        onClick={onResetGame}
        disabled={!canResetGame}
        className={`${baseBtn} bg-blue-500 hover:bg-blue-600 text-white shadow-blue-500/20`}
      >
        Nueva partida
      </button>

      <button
        type="button"
        onClick={onResetScores}
        disabled={!canResetScores}
        className={`${baseBtn} bg-emerald-600 hover:bg-emerald-700 text-slate-300 shadow-emerald-500/20`}
      >
        Reiniciar puntos
      </button>
    </>
  );
}
