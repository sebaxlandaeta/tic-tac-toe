interface ScoresProps {
  x: number;
  o: number;
  draws: number;
}

export default function Scores({ x, o, draws }: ScoresProps) {
  return (
    <>
      <div className="bg-[#121f36] border border-blue-400/40 rounded-xl p-3 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-blue-400"></div>

        <div className="flex justify-between items-center">
          <span className="text-[10px] text-slate-400 font-medium">
            JUGADOR 1
          </span>
          <span className="text-blue-400 font-bold text-base">X</span>
        </div>

        <p className="text-2xl font-bold mt-1">{x}</p>
      </div>

      <div className="bg-[#172238] border border-slate-500/30 rounded-xl p-3 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-slate-400"></div>

        <div className="flex justify-between items-center">
          <span className="text-[10px] text-slate-400 font-medium">
            EMPATES
          </span>
          <span className="text-slate-400 font-bold text-base">=</span>
        </div>

        <p className="text-2xl font-bold mt-1 text-slate-200">{draws}</p>
      </div>

      <div className="bg-[#102a29] border border-emerald-400/40 rounded-xl p-3 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-emerald-400"></div>

        <div className="flex justify-between items-center">
          <span className="text-[10px] text-slate-400 font-medium">
            JUGADOR 2
          </span>
          <span className="text-emerald-400 font-bold text-base">O</span>
        </div>

        <p className="text-2xl font-bold mt-1">{o}</p>
      </div>
    </>
  );
}
