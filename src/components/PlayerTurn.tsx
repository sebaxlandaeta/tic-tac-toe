import type { PlayerTurnProps } from "../interfaces/components-props";
import { colorVariant, getVariantClasses } from "../utils/color-variants";

export default function PlayerTurn({ turn, winner, isDraw }: PlayerTurnProps) {
  const isFinished = Boolean(winner || isDraw);
  const status = isFinished ? "Fin del juego" : "En partida";
  const statusDotClass = isFinished
    ? "bg-rose-500 dark:bg-rose-400"
    : "bg-emerald-500 dark:bg-emerald-400";
  const turnVariant = colorVariant(turn);
  const { text } = getVariantClasses(turnVariant);

  return (
    <>
      <div className="min-w-0">
        <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-medium">
          Turno Actual
        </p>

        <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5">
          <span
            className={`${text} font-bold text-xl sm:text-2xl leading-none`}
          >
            {turn?.toUpperCase()}
          </span>
          <span className="font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-200 truncate">
            {winner ? "Ganó la partida" : isDraw ? "Empate" : "Es tu turno"}
          </span>
        </div>
      </div>

      <div className="shrink-0 bg-white dark:bg-gray-900 border border-slate-200 dark:border-white/10 rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 flex items-center gap-1.5 sm:gap-2">
        <span className={`w-1.5 h-1.5 rounded-full ${statusDotClass}`} />
        <span className="text-[10px] font-medium text-slate-800 dark:text-slate-300 whitespace-nowrap">
          {status}
        </span>
      </div>
    </>
  );
}
