import { SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductGrid } from "../components/products/ProductGrid";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { Button } from "../components/ui/Button";
import { PageHeader } from "../components/ui/PageHeader";
import { RouteMeta } from "../app/RouteMeta";
import {
  availableFilterRanges,
  categories,
  categoryFromSlug,
  categoryToSlug,
  getDerivedFilters,
  priceRange,
  products,
} from "../features/products/productData";

type Sort =
  | "recommended"
  | "price-asc"
  | "price-desc"
  | "power-desc"
  | "range-desc";

function FilterControls({
  idPrefix,
  maxPrice,
  setMaxPrice,
  minPower,
  setMinPower,
  minRange,
  setMinRange,
  reset,
}: {
  idPrefix: string;
  maxPrice: number;
  setMaxPrice: (value: number) => void;
  minPower: number;
  setMinPower: (value: number) => void;
  minRange: number;
  setMinRange: (value: number) => void;
  reset: () => void;
}) {
  return (
    <div className="space-y-7">
      <div>
        <label
          htmlFor={`${idPrefix}-price`}
          className="flex justify-between gap-3 font-semibold"
        >
          <span>Ціна до</span>
          <span className="tabular-nums text-brand">
            {maxPrice.toLocaleString("uk-UA")} ₴
          </span>
        </label>
        <input
          id={`${idPrefix}-price`}
          type="range"
          min={Math.floor(priceRange.min / 1000) * 1000}
          max={Math.ceil(priceRange.max / 1000) * 1000}
          step="1000"
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          className="mt-3 w-full accent-[var(--brand)]"
        />
      </div>
      <div>
        <label
          htmlFor={`${idPrefix}-power`}
          className="flex justify-between gap-3 font-semibold"
        >
          <span>Потужність від</span>
          <span className="tabular-nums text-brand">{minPower} Вт</span>
        </label>
        <input
          id={`${idPrefix}-power`}
          type="range"
          min={availableFilterRanges.motorPowerW.min}
          max={availableFilterRanges.motorPowerW.max}
          step="100"
          value={minPower}
          onChange={(event) => setMinPower(Number(event.target.value))}
          className="mt-3 w-full accent-[var(--brand)]"
        />
      </div>
      <div>
        <label
          htmlFor={`${idPrefix}-range`}
          className="flex justify-between gap-3 font-semibold"
        >
          <span>Запас ходу від</span>
          <span className="tabular-nums text-brand">{minRange} км</span>
        </label>
        <input
          id={`${idPrefix}-range`}
          type="range"
          min="0"
          max={availableFilterRanges.rangeKm.max}
          step="5"
          value={minRange}
          onChange={(event) => setMinRange(Number(event.target.value))}
          className="mt-3 w-full accent-[var(--brand)]"
        />
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={reset}
        className="w-full"
      >
        Скинути фільтри
      </Button>
    </div>
  );
}

export default function CatalogPage() {
  const { category: categorySlug } = useParams();
  const selectedCategory = categorySlug
    ? categoryFromSlug(categorySlug)
    : undefined;
  const invalidCategory = Boolean(categorySlug && !selectedCategory);
  const [sort, setSort] = useState<Sort>("recommended");
  const [maxPrice, setMaxPrice] = useState(
    Math.ceil(priceRange.max / 1000) * 1000,
  );
  const [minPower, setMinPower] = useState(0);
  const [minRange, setMinRange] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!filtersOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    filterCloseRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFiltersOpen(false);
      if (event.key !== "Tab") return;
      const panel = document.getElementById("mobile-filters");
      const focusable = panel?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), input, select, a[href]",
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
  }, [filtersOpen]);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const filters = getDerivedFilters(product);
      return (
        (!selectedCategory || product.category === selectedCategory) &&
        (product.price ?? Infinity) <= maxPrice &&
        (filters.motorPowerW ?? 0) >= minPower &&
        (filters.rangeKm ?? 0) >= minRange
      );
    });
    return [...filtered].sort((a, b) => {
      if (sort === "price-asc")
        return (a.price ?? Infinity) - (b.price ?? Infinity);
      if (sort === "price-desc")
        return (b.price ?? -Infinity) - (a.price ?? -Infinity);
      if (sort === "power-desc")
        return (
          (getDerivedFilters(b).motorPowerW ?? 0) -
          (getDerivedFilters(a).motorPowerW ?? 0)
        );
      if (sort === "range-desc")
        return (
          (getDerivedFilters(b).rangeKm ?? 0) -
          (getDerivedFilters(a).rangeKm ?? 0)
        );
      return a.id - b.id;
    });
  }, [maxPrice, minPower, minRange, selectedCategory, sort]);

  const reset = () => {
    setMaxPrice(Math.ceil(priceRange.max / 1000) * 1000);
    setMinPower(0);
    setMinRange(0);
  };

  if (invalidCategory)
    return (
      <>
        <RouteMeta
          title="Категорію не знайдено"
          description="Такої категорії в каталозі Техновежі немає."
        />
        <PageHeader
          title="Категорію не знайдено"
          description="Посилання могло застаріти. Перейдіть до повного каталогу, щоб побачити доступні моделі."
        />
        <div className="container-page section-space">
          <Button to="/catalog">Відкрити каталог</Button>
        </div>
      </>
    );

  const title = selectedCategory ?? "Каталог електротранспорту";
  return (
    <>
      <RouteMeta
        title={title}
        description={`Порівнюйте ${selectedCategory?.toLowerCase() ?? "електротранспорт"} за ціною, потужністю та запасом ходу.`}
      />
      <PageHeader
        eyebrow="Реальні моделі та характеристики"
        title={title}
        description="Відфільтруйте техніку за ключовими параметрами та відкрийте повну картку для детального порівняння."
      />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Головна", to: "/" },
            { label: "Каталог", to: selectedCategory ? "/catalog" : undefined },
            ...(selectedCategory ? [{ label: selectedCategory }] : []),
          ]}
        />
        <nav
          aria-label="Категорії каталогу"
          className="flex gap-2 overflow-x-auto pb-3"
        >
          <Link
            to="/catalog"
            className={`shrink-0 rounded-xl border px-4 py-2.5 font-semibold ${!selectedCategory ? "border-[var(--brand)] bg-[var(--brand-subtle)] text-brand" : "border-default bg-surface text-secondary"}`}
          >
            Усі моделі
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              to={`/catalog/${categoryToSlug(category)}`}
              className={`shrink-0 rounded-xl border px-4 py-2.5 font-semibold ${selectedCategory === category ? "border-[var(--brand)] bg-[var(--brand-subtle)] text-brand" : "border-default bg-surface text-secondary"}`}
            >
              {category}
            </Link>
          ))}
        </nav>
      </div>
      <div className="container-page pb-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-secondary">
            <strong className="text-main">{visibleProducts.length}</strong>{" "}
            моделей
          </p>
          <div className="flex w-full min-w-0 flex-col gap-2 min-[390px]:flex-row sm:w-auto">
            <Button
              type="button"
              variant="outline"
              className="w-full shrink-0 min-[390px]:w-auto lg:hidden"
              onClick={() => setFiltersOpen(true)}
            >
              <SlidersHorizontal size={18} /> Фільтри
            </Button>
            <label className="sr-only" htmlFor="sort">
              Сортування
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className="min-h-12 min-w-0 flex-1 rounded-xl border border-default bg-surface px-3 text-main sm:px-4"
            >
              <option value="recommended">За замовчуванням</option>
              <option value="price-asc">Ціна: від меншої</option>
              <option value="price-desc">Ціна: від більшої</option>
              <option value="power-desc">Спочатку потужніші</option>
              <option value="range-desc">За запасом ходу</option>
            </select>
          </div>
        </div>
        <div className="grid min-w-0 gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="hidden rounded-2xl border border-default bg-surface p-5 lg:block">
            <h2 className="mb-6 text-xl font-bold">Фільтри</h2>
            <FilterControls
              idPrefix="desktop"
              {...{
                maxPrice,
                setMaxPrice,
                minPower,
                setMinPower,
                minRange,
                setMinRange,
                reset,
              }}
            />
          </aside>
          <div className="min-w-0">
            {visibleProducts.length ? (
              <ProductGrid
                products={visibleProducts}
                eagerCount={4}
                className="sm:grid-cols-2 xl:grid-cols-3"
              />
            ) : (
              <div className="rounded-2xl border border-default bg-surface p-8 text-center sm:p-10">
                <h2 className="text-2xl font-bold">Моделей не знайдено</h2>
                <p className="mt-3 text-secondary">
                  Спробуйте послабити фільтри або переглянути іншу категорію.
                </p>
                <Button className="mt-6" type="button" onClick={reset}>
                  Скинути фільтри
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      {filtersOpen && (
        <div
          className="fixed inset-0 z-50 bg-[var(--overlay)] lg:hidden"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setFiltersOpen(false);
          }}
        >
          <aside
            id="mobile-filters"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-title"
            className="ml-auto h-dvh w-[min(90vw,380px)] overflow-y-auto bg-raised p-5"
          >
            <div className="mb-8 flex items-center justify-between">
              <h2 id="filter-title" className="text-2xl font-bold">
                Фільтри
              </h2>
              <button
                ref={filterCloseRef}
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="grid size-12 place-items-center rounded-xl border border-default"
                aria-label="Закрити фільтри"
              >
                <X size={22} />
              </button>
            </div>
            <FilterControls
              idPrefix="mobile"
              {...{
                maxPrice,
                setMaxPrice,
                minPower,
                setMinPower,
                minRange,
                setMinRange,
                reset,
              }}
            />
            <Button
              type="button"
              className="mt-4 w-full"
              onClick={() => setFiltersOpen(false)}
            >
              Показати {visibleProducts.length}
            </Button>
          </aside>
        </div>
      )}
    </>
  );
}
