import type { PlayerTurnProps } from "../interfaces/props";
import { colorVariant, getVariantClasses } from "../utils/color-variants";

export default function PlayerTurn({ turn, winner, isDraw }: PlayerTurnProps) {
  const status = winner || isDraw ? "Fin del juego" : "En partida";
  const statusDotClass = winner || isDraw ? "bg-red-400" : "bg-emerald-400";
  const turnVariant = colorVariant(turn);
  const { text } = getVariantClasses(turnVariant);

  return (
    <>
      <div>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">
          Turno Actual
        </p>

        <div className="flex items-center justify-center gap-2 mt-0.5">
          <span className={`${text} font-bold text-2xl`}>
            {turn?.toUpperCase()}
          </span>
          <span className="font-semibold text-[14px]">Es tu turno</span>
        </div>
      </div>

      <div className="bg-[#172238] border border-white/5 rounded-full px-3 py-1.5 flex items-center gap-2">
        <span className={`w-1.5 h-1.5 rounded-full ${statusDotClass}`}></span>
        <span className="text-[10px] font-medium text-slate-400">{status}</span>
      </div>
    </>
  );
}
