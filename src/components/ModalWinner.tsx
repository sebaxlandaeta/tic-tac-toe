import type { WinnerModalProps } from "../interfaces/props";
import { WINNER_MODAL_STYLES } from "../utils/constans";
import { GameButton } from "./GameButton";

export function WinnerModal({
  winner,
  isDraw,
  onResetGame,
  onResetScores,
}: WinnerModalProps) {
  if (!winner && !isDraw) return null;

  const result = winner === "x" || winner === "o" ? winner : "draw";
  const accent = WINNER_MODAL_STYLES[result];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm"
    >
      <div
        className={`relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#101a2d] p-6 text-center shadow-2xl ${accent.glow}`}
      >
        <div
          className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border text-2xl font-black uppercase ${accent.badge}`}
        >
          {winner ?? "="}
        </div>

        <h2 className="mt-4 text-xl font-bold text-slate-100">
          {accent.title}
        </h2>
        <p className="mt-1 text-sm text-slate-400">{accent.subtitle}</p>

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <GameButton
            btn={{
              label: "Nueva partida",
              variant: "blue",
              onClick: onResetGame,
            }}
          />
          <GameButton
            btn={{
              label: "Reiniciar puntos",
              variant: "emerald",
              onClick: onResetScores,
            }}
          />
        </div>
      </div>
    </div>
  );
}
