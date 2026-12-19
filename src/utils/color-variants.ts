import type { ScoreCardProps } from "../interfaces/components-props";

export const colorVariant = (value: string | null) => {
  if (value === "x") return "blue-400";
  if (value === "o") return "emerald-400";
  return null;
};

export const getVariantClasses = (variant: string | null) => {
  switch (variant) {
    case "blue-400":
      return {
        text: "text-blue-600 dark:text-blue-400",
        bg: "bg-blue-500/15 dark:bg-blue-400/10",
        border: "border-blue-500/35 dark:border-blue-400/30",
      };
    case "emerald-400":
      return {
        text: "text-emerald-600 dark:text-emerald-400",
        bg: "bg-emerald-500/15 dark:bg-emerald-400/10",
        border: "border-emerald-500/35 dark:border-emerald-400/30",
      };
    default:
      return {
        text: "text-slate-700 dark:text-slate-200",
        bg: "bg-slate-200/80 hover:bg-slate-300/80 dark:bg-[#162238] dark:hover:bg-[#1c2c48]",
        border: "border-slate-300/80 dark:border-white/10",
      };
  }
};

export const getClassScoreCard = (variant: ScoreCardProps["variant"]) => {
  const styles = {
    x: {
      container:
        "bg-blue-400/50 border-blue-500 dark:bg-[#101d35] dark:border-blue-400/50",
      label: "text-blue-700 dark:text-blue-400",
      value: "text-black dark:text-slate-100",
    },
    o: {
      container:
        "bg-emerald-500/10 border-emerald-500/40 dark:bg-[#0f2422] dark:border-emerald-400/50",
      label: "text-emerald-600 dark:text-emerald-400",
      value: "text-emeblack dark:text-slate-100",
    },
    draws: {
      container:
        "bg-slate-200/80 border-slate-300 dark:bg-[#131d31] dark:border-white/15",
      label: "text-slate-700 dark:text-slate-300",
      value: "text-slate-900 dark:text-slate-100",
    },
  };

  return styles[variant];
};