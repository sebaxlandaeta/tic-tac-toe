import { THEME_ICONS_SVG } from "../utils/constans";
import type { HeaderProps } from "../interfaces/components-props";

export default function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="flex items-center justify-between shrink-0 pt-[env(safe-area-inset-top)]">
      <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        Tic <span className="text-blue-600 dark:text-blue-400">Tac</span>{" "}
        <span className="text-emerald-600 dark:text-emerald-400">Toe</span>
      </h1>

      <button
        type="button"
        onClick={onToggleTheme}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white dark:bg-[#172238] border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-200/70 dark:hover:bg-[#1e2d49] active:scale-95 transition cursor-pointer"
        dangerouslySetInnerHTML={{
          __html: isDark ? THEME_ICONS_SVG.sun : THEME_ICONS_SVG.moon,
        }}
      />
    </header>
  );
}
