import type { Scores, ScoreCardItem } from "../interfaces/game";
import type { GameButtonVariant } from "../interfaces/components-props";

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
    badge:
      "bg-blue-500/15 border-blue-500/30 text-blue-600 dark:border-blue-400/40 dark:text-blue-300",
    glow: "shadow-blue-500/15",
    title: "Victoria de X",
    subtitle: "¡Jugador 1 ganó la partida!",
  },
  o: {
    badge:
      "bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:border-emerald-400/40 dark:text-emerald-300",
    glow: "shadow-emerald-500/15",
    title: "Victoria de O",
    subtitle: "¡Jugador 2 ganó la partida!",
  },
  draw: {
    badge:
      "bg-slate-500/15 border-slate-400/40 text-slate-700 dark:bg-slate-400/15 dark:text-slate-300",
    glow: "shadow-slate-500/15",
    title: "¡Empate!",
    subtitle: "Nadie se llevó la ronda",
  },
} as const;

export const GAME_BUTTON_BASE =
  "px-2.5 py-2.5 sm:px-4 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm transition shadow-lg cursor-pointer disabled:opacity-40 disabled:pointer-events-none";

export const GAME_BUTTON_COLORS: Record<GameButtonVariant, string> = {
  blue: "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20",
  emerald:
    "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20",
};

export const THEME_ICONS_SVG = {
  sun: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
} as const;