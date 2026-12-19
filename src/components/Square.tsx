import type { SquareProps } from "../interfaces/components-props";
import { colorVariant, getVariantClasses } from "../utils/color-variants";

export default function Square({ value, onUpdate }: SquareProps) {
  const variant = colorVariant(value);
  const { text, bg, border } = getVariantClasses(variant);

  return (
    <button
      type="button"
      onClick={onUpdate}
      className={`aspect-square w-full min-w-0 rounded-lg sm:rounded-xl border flex items-center justify-center text-4xl sm:text-5xl font-bold leading-none select-none touch-manipulation active:scale-[0.97] transition cursor-pointer ${text} ${bg} ${border}`}
    >
      {value ? value.toUpperCase() : ""}
    </button>
  );
}
