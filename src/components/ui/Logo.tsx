import { Zap } from "lucide-react";
import { Link } from "react-router-dom";

export function Logo() {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 rounded-lg"
      aria-label="Техновежа — на головну"
    >
      <span className="grid size-10 place-items-center rounded-xl bg-[var(--brand)] text-white transition-transform duration-200 group-hover:-rotate-3">
        <Zap size={22} strokeWidth={2.4} />
      </span>
      <span className="hidden font-display text-xl font-bold tracking-tight min-[350px]:inline">
        Техно<span className="text-brand">вежа</span>
      </span>
    </Link>
  );
}
