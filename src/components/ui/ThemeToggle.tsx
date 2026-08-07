import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../app/theme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="button-motion group grid size-12 place-items-center rounded-xl border border-default bg-surface text-main hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-interactive hover:shadow-md active:translate-y-0 active:scale-95 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:rotate-12"
      aria-label={isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
