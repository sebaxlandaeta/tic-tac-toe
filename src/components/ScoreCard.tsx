import type { ScoreCardProps } from "../interfaces/props";
import { getClassScoreCard } from "../utils/color-variants";
import { concatZero } from "../utils/game";

export function ScoreCard({ label, subtitle, value, variant }: ScoreCardProps) {
  const colors = getClassScoreCard(variant);

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-xl border p-3 ${colors.container}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-medium text-slate-400">
          {subtitle ?? ""}
        </span>
        <span className={`text-base font-bold ${colors.label}`}>{label}</span>
      </div>

      <p className={`mt-1 text-2xl font-bold tabular-nums ${colors.value}`}>
        {concatZero(value)}
      </p>
    </div>
  );
}
