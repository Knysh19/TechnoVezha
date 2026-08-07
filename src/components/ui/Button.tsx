import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost" | "outline";
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
  to?: string;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-[var(--brand)] text-white shadow-lg shadow-orange-950/10 hover:bg-[var(--brand-hover)] hover:shadow-xl hover:shadow-orange-950/15 active:bg-[var(--brand-active)]",
  secondary:
    "bg-interactive text-main hover:bg-[var(--page-alt)] hover:shadow-md",
  ghost: "bg-transparent text-main hover:bg-interactive hover:text-brand",
  outline:
    "border border-strong bg-transparent text-main hover:border-[var(--brand)] hover:bg-interactive hover:text-brand hover:shadow-md",
};

export function Button({
  children,
  variant = "primary",
  to,
  className = "",
  ...props
}: Props) {
  const classes = `button-motion group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:scale-110 ${styles[variant]} ${className}`;
  if (to)
    return (
      <Link className={classes} to={to}>
        {children}
      </Link>
    );
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
