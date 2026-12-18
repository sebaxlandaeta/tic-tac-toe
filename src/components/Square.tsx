import type { SquareProps } from "../types/interfaces";

export default function Square({ value, onUpdate }: SquareProps) {
  return (
    <button
      onClick={onUpdate}
      className="aspect-square rounded-xl border border-blue-400/20 flex items-center justify-center text-4xl font-bold text-blue-400 hover:bg-blue-500/20 transition cursor-pointer"
    >
      {value}
    </button>
  );
}
