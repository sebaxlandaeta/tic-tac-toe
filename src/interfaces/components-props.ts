import type { Turn, GameState } from "./game";
export interface WinnerModalProps {
  winner: string | null;
  isDraw: boolean;
  onResetGame: () => void;
  onResetScores: () => void;
}

export interface GameButton {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: GameButtonVariant;
  className?: string;
}

export interface ScoreCardProps {
    label: string;
    value: number;
    subtitle?: string;
    variant: "x" | "o" | "draws";
}


export interface PlayerTurnProps {
  turn: Turn | null;
  winner: string | null
  isDraw: boolean
}
export interface BoardProps {
  game: GameState
  onUpdate: (index: number) => void;
}

export interface SquareProps {
  value: string;
  onUpdate: () => void;
}

export interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export interface GameButtonProps {
  btn: GameButton
}

export type GameButtonVariant = "blue" | "emerald";