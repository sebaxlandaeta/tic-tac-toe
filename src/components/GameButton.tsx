import type { GameButtonProps } from "../interfaces/props";
import { GAME_BUTTON_BASE, GAME_BUTTON_COLORS } from "../utils/constans";

export function GameButton({ btn }: GameButtonProps) {
  return (
    <button
      type="button"
      onClick={btn.onClick}
      disabled={btn.disabled}
      className={`${GAME_BUTTON_BASE} ${GAME_BUTTON_COLORS[btn.variant ?? "blue"]} ${btn.className ?? ""}`}
    >
      {btn.label}
    </button>
  );
}
