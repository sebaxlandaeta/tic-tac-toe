import type { SquareProps } from "../interfaces/props";
import { colorVariant, getVariantClasses } from "../utils/color-variants";

export default function Square({ value, onUpdate }: SquareProps) {
  const variant = colorVariant(value);
  const { text, bg, border } = getVariantClasses(variant);

  const baseStyles =
    "aspect-square rounded-xl border flex items-center justify-center text-5xl font-bold transition cursor-pointer";

  return (
    <button
      onClick={onUpdate}
      className={`${baseStyles} ${text} ${bg} ${border}`}
    >
      {value}
    </button>
  );
}
