import type { GameButtonProps } from "../interfaces/components-props";
import { GAME_BUTTON_BASE, GAME_BUTTON_COLORS } from "../utils/constans";

export function GameButton({ btn }: GameButtonProps) {
  return (
    <button
      type="button"
      onClick={btn.onClick}
      disabled={btn.disabled}
      className={`min-w-0 w-full touch-manipulation active:scale-[0.98] leading-tight truncate ${GAME_BUTTON_BASE} ${GAME_BUTTON_COLORS[btn.variant ?? "blue"]} ${btn.className ?? ""}`}
    >
      {btn.label}
    </button>
  );
}
