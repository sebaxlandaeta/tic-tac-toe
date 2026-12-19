import type { ScoreCardProps } from "../interfaces/components-props";
import { getClassScoreCard } from "../utils/color-variants";
import { concatZero } from "../utils/game";

export function ScoreCard({ label, subtitle, value, variant }: ScoreCardProps) {
  const colors = getClassScoreCard(variant);

  return (
    <div
      className={`relative h-full w-full min-w-0 overflow-hidden rounded-xl border p-2 sm:p-3 ${colors.container}`}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="text-[9px] sm:text-[10px] font-medium text-slate-800 dark:text-slate-400 truncate">
          {subtitle ?? ""}
        </span>
        <span
          className={`text-sm sm:text-base font-bold shrink-0 ${colors.label}`}
        >
          {label}
        </span>
      </div>

      <p
        className={`mt-0.5 sm:mt-1 text-xl sm:text-2xl font-bold tabular-nums leading-tight ${colors.value}`}
      >
        {concatZero(value)}
      </p>
    </div>
  );
}
