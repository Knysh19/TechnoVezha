import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  categories,
  categoryToSlug,
} from "../../features/products/productData";
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "../ui/ThemeToggle";

const navigation = [
  { label: "Каталог", to: "/catalog" },
  { label: "Доставка", to: "/delivery" },
  { label: "Контакти", to: "/contacts" },
];

const navClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 font-semibold transition-colors hover:text-brand ${isActive ? "text-brand" : "text-secondary"}`;

export function Header() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const panel = document.getElementById("mobile-menu");
      const focusable = panel?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="bg-[var(--brand)] px-4 py-2 text-center text-sm font-bold text-white">
        Допоможемо підібрати електротранспорт під ваші потреби
      </div>
      <header className="sticky top-0 z-40 border-b border-default bg-[var(--header)] backdrop-blur-md">
        <div className="container-page flex h-18 items-center justify-between gap-4">
          <Logo />
          <nav
            aria-label="Основна навігація"
            className="hidden items-center gap-1 lg:flex"
          >
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} className={navClass}>
                {item.label}
              </NavLink>
            ))}
            <div className="group relative">
              <button
                type="button"
                className="min-h-11 rounded-lg px-3 py-2 font-semibold text-secondary transition-colors hover:text-brand"
              >
                Категорії
              </button>
              <div className="invisible absolute right-0 top-full w-64 translate-y-2 rounded-xl border border-default bg-raised p-2 opacity-0 shadow-raised transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {categories.map((category) => (
                  <Link
                    key={category}
                    className="block rounded-lg px-3 py-2.5 font-semibold text-secondary hover:bg-interactive hover:text-main"
                    to={`/catalog/${categoryToSlug(category)}`}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="button-motion grid size-12 place-items-center rounded-xl border border-default bg-surface hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-interactive hover:shadow-md active:translate-y-0 active:scale-95 lg:hidden"
              aria-label="Відкрити меню"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-[var(--overlay)]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <aside
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Мобільна навігація"
            className="ml-auto flex h-dvh w-[min(90vw,380px)] flex-col overflow-y-auto bg-raised p-5 shadow-raised"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="grid size-12 place-items-center rounded-xl border border-default transition-colors duration-200 hover:border-[var(--brand)] hover:bg-interactive hover:text-brand"
                aria-label="Закрити меню"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="mt-8 flex flex-col" aria-label="Мобільна навігація">
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  onClick={() => setOpen(false)}
                  to={item.to}
                  className="border-b border-default py-4 text-lg font-bold"
                >
                  {item.label}
                </NavLink>
              ))}
              <p className="mb-2 mt-7 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                Категорії
              </p>
              {categories.map((category) => (
                <Link
                  key={category}
                  onClick={() => setOpen(false)}
                  className="rounded-lg py-3 font-semibold text-secondary hover:text-brand"
                  to={`/catalog/${categoryToSlug(category)}`}
                >
                  {category}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
