import type { ScoreCardProps } from "../interfaces/props";

export const colorVariant = (value: string | null) => {
  if (value === "x") return "blue-400";
  if (value === "o") return "emerald-400";
  return null;
};

export const getVariantClasses = (variant: string | null) => {
  switch (variant) {
    case "blue-400":
      return {
        text: "text-blue-400",
        bg: "bg-blue-400/10",
        border: "border-blue-400/30",
      };
    case "emerald-400":
      return {
        text: "text-emerald-400",
        bg: "bg-emerald-400/10",
        border: "border-emerald-400/30",
      };
    default:
      return {
        text: "text-slate-200",
        bg: "bg-gray-800/40 hover:bg-gray-700/40",
        border: "border-gray-300/10",
      };
  }
};

export const getClassScoreCard = (variant: ScoreCardProps["variant"]) => {
  const styles = {
    x: {
      container: "bg-blue-500/10 border-blue-400",
      label: "text-blue-400",
      value: "text-slate-100",
    },
    o: {
      container: "bg-emerald-500/10 border-emerald-400",
      label: "text-emerald-400",
      value: "text-slate-100",
    },
    draws: {
      container: "bg-slate-400/10 border-slate-400",
      label: "text-slate-300",
      value: "text-slate-100",
    },
  };

  return styles[variant];
};