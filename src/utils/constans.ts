import type { Scores, ScoreCardItem } from "../interfaces/game";
import type { GameButtonVariant } from "../interfaces/props";

export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const INITIAL_SCORES: Scores = {
  x: 0,
  o: 0,
  draws: 0,
};

export const SCORE_CARDS: readonly ScoreCardItem[] = [
  {
    id: "x",
    subtitle: "JUGADOR 1",
    label: "X",
    variant: "x",
    getValue: (scores) => scores.x,
  },
  {
    id: "draws",
    subtitle: "EMPATES",
    label: "=",
    variant: "draws",
    getValue: (scores) => scores.draws,
  },
  {
    id: "o",
    subtitle: "JUGADOR 2",
    label: "O",
    variant: "o",
    getValue: (scores) => scores.o,
  },
];

export const WINNER_MODAL_STYLES = {
  x: {
    badge: "bg-blue-500/15 border-blue-400/40 text-blue-300",
    glow: "shadow-blue-500/15",
    title: "Victoria de X",
    subtitle: "¡Jugador 1 ganó la partida!",
  },
  o: {
    badge: "bg-emerald-500/15 border-emerald-400/40 text-emerald-300",
    glow: "shadow-emerald-500/15",
    title: "Victoria de O",
    subtitle: "¡Jugador 2 ganó la partida!",
  },
  draw: {
    badge: "bg-slate-400/15 border-slate-400/40 text-slate-300",
    glow: "shadow-slate-500/15",
    title: "¡Empate!",
    subtitle: "Nadie se llevó la ronda",
  },
} as const;

export const GAME_BUTTON_BASE = "py-3 rounded-xl font-semibold text-sm transition shadow-lg cursor-pointer disabled:opacity-40 disabled:pointer-events-none";

export const GAME_BUTTON_COLORS: Record<GameButtonVariant, string> = {
  blue: "bg-blue-500 hover:bg-blue-600 text-white shadow-blue-500/20",
  emerald: "bg-emerald-600 hover:bg-emerald-700 text-slate-300 shadow-emerald-500/20",
};
