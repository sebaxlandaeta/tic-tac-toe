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