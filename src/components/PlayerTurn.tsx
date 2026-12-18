import type { PlayerTurnProps } from "../types/interfaces";

export default function PlayerTurn({ turn, winner, isDraw }: PlayerTurnProps) {
  const status = winner || isDraw ? "Terminada" : "En partida";
  return (
    <>
      <div>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest">
          Turno Actual
        </p>

        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-blue-400 font-bold text-lg">
            {turn?.toUpperCase()}
          </span>
          <span className="font-semibold text-sm">Es tu turno</span>
        </div>
      </div>

      <div className="bg-[#172238] border border-white/5 rounded-full px-3 py-1.5 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span className="text-[10px] text-slate-400">{status}</span>
      </div>
    </>
  );
}
