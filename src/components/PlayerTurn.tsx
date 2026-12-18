import type { PlayerTurnProps } from "../types/interfaces";

export default function PlayerTurn({ turn }: PlayerTurnProps) {
  const currentStyles = `scale-105 border-green-500 bg-green-300/20 text-green-400 shadow-lg shadow-green-500/30`;
  const inactiveStyles = `border-slate-700 bg-slate-300/50 text-slate-800 opacity-50`;
  const baseStyles = `flex h-13 w-13 items-center justify-center rounded-xl border text-2xl font-bold transition-all duration-300`;

  const turnClass = (isActive: boolean) => {
    return `${baseStyles}${isActive ? currentStyles : inactiveStyles}`;
  };

  return (
    <div className="flex items-center justify-center gap-4">
      <div className={turnClass(turn === "x")}>X</div>
      <div className={turnClass(turn === "o")}>O</div>
    </div>
  );
}
