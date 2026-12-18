import { concatZero } from "../utils/game";
import type { ScoresProps } from "../interfaces/props";

export default function Scores({ x, o, draws }: ScoresProps) {
  return (
    <>
      <div className="bg-blue-400/10 border border-blue-400 rounded-xl p-3 relative overflow-hidden">
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-slate-400 font-medium">
            JUGADOR 1
          </span>
          <span className="text-blue-400 font-bold text-base">X</span>
        </div>

        <p className="text-2xl font-bold mt-1">{concatZero(x)}</p>
      </div>

      <div className="bg-slate-500/20 border border-slate-500 rounded-xl p-3 relative overflow-hidden">
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-slate-400 font-medium">
            EMPATES
          </span>
          <span className="text-slate-400 font-bold text-base">=</span>
        </div>

        <p className="text-2xl font-bold mt-1 text-slate-200">
          {concatZero(draws)}
        </p>
      </div>

      <div className="bg-emerald-400/10 border border-emerald-400 rounded-xl p-3 relative overflow-hidden">
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-slate-400 font-medium">
            JUGADOR 2
          </span>
          <span className="text-emerald-400 font-bold text-base">O</span>
        </div>

        <p className="text-2xl font-bold mt-1">{concatZero(o)}</p>
      </div>
    </>
  );
}
