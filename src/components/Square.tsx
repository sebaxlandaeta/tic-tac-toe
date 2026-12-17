import type { SquareProps } from "../types/interfaces";

export default function Square({ value, onUpdate }: SquareProps) {
  return (
    <button
      onClick={onUpdate}
      className="w-24 h-24 aspect-square border border-gray-300 bg-white text-2xl font-bold flex items-center justify-center"
    >
      {value}
    </button>
  );
}
