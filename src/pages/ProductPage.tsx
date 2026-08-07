import {
  ArrowLeft,
  ArrowUpRight,
  BatteryCharging,
  Gauge,
  PackageCheck,
  Play,
  Route,
  Scale,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductGrid } from "../components/products/ProductGrid";
import { ProductImage } from "../components/products/ProductImage";
import { ProductPrice } from "../components/products/ProductPrice";
import { SpecificationRow } from "../components/products/SpecificationRow";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { Button } from "../components/ui/Button";
import { RouteMeta } from "../app/RouteMeta";
import {
  categoryToSlug,
  getDerivedFilters,
  getProductById,
  getRelatedProducts,
} from "../features/products/productData";

export default function ProductPage() {
  const { id } = useParams();
  const product = getProductById(Number(id));
  const [activeImage, setActiveImage] = useState(0);

  if (!product)
    return (
      <div className="container-page section-space">
        <RouteMeta
          title="Модель не знайдено"
          description="Такої моделі в каталозі Техновежі немає."
        />
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
          Помилка 404
        </p>
        <h1 className="mt-3 text-4xl font-bold">Модель не знайдено</h1>
        <p className="mt-4 text-secondary">
          Перевірте адресу або поверніться до актуального каталогу.
        </p>
        <Button to="/catalog" className="mt-7">
          <ArrowLeft size={18} /> До каталогу
        </Button>
      </div>
    );

  const filters = getDerivedFilters(product);
  const metrics = [
    [
      Zap,
      "Потужність",
      filters.motorPowerW ? `${filters.motorPowerW} Вт` : null,
    ],
    [
      Gauge,
      "Швидкість",
      filters.maxSpeedKmh ? `${filters.maxSpeedKmh} км/год` : null,
    ],
    [Route, "Запас ходу", filters.rangeKm ? `до ${filters.rangeKm} км` : null],
    [
      Scale,
      "Навантаження",
      filters.payloadKg ? `${filters.payloadKg} кг` : null,
    ],
    [
      BatteryCharging,
      "Напруга",
      filters.batteryVoltageV ? `${filters.batteryVoltageV} В` : null,
    ],
  ].filter((item) => item[2]);
  const related = getRelatedProducts(product);

  return (
    <>
      <RouteMeta
        title={product.name}
        description={product.description.slice(0, 155)}
      />
      <div className="container-page py-8 md:py-10">
        <Breadcrumbs
          items={[
            { label: "Головна", to: "/" },
            { label: "Каталог", to: "/catalog" },
            {
              label: product.category,
              to: `/catalog/${categoryToSlug(product.category)}`,
            },
            { label: product.name },
          ]}
        />
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <section aria-label="Фотографії товару">
            <div className="overflow-hidden rounded-2xl border border-default bg-white shadow-card">
              <ProductImage
                src={product.images[activeImage]}
                alt={`${product.name}, фото ${activeImage + 1}`}
                eager
                className="aspect-[4/3] w-full object-contain p-5"
              />
            </div>
            {product.images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
                {product.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Показати фото ${index + 1}`}
                    aria-pressed={activeImage === index}
                    className={`overflow-hidden rounded-xl border bg-white p-1 ${activeImage === index ? "border-[var(--brand)] ring-2 ring-[var(--brand)]/20" : "border-default"}`}
                  >
                    <ProductImage
                      src={image}
                      alt=""
                      className="aspect-square w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>
          <section className="min-w-0 lg:sticky lg:top-28">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
              {product.category}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              {product.name}
            </h1>
            <ProductPrice
              price={product.price}
              currency={product.currency}
              className="mt-6 text-3xl"
            />
            <p className="mt-6 text-base text-secondary [overflow-wrap:anywhere] sm:text-lg">
              {product.description}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {metrics.map(([Icon, label, value]) => {
                const MetricIcon = Icon as typeof Gauge;
                return (
                  <div
                    key={String(label)}
                    className="rounded-xl border border-default bg-surface p-4"
                  >
                    <MetricIcon size={20} className="text-brand" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-wider text-muted">
                      {String(label)}
                    </p>
                    <p className="mt-1 font-bold tabular-nums">
                      {String(value)}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 rounded-2xl border border-default bg-page-alt p-5">
              <div className="flex gap-3">
                <PackageCheck
                  className="mt-0.5 shrink-0 text-brand"
                  size={22}
                />
                <div>
                  <h2 className="text-lg font-bold">Потрібна консультація?</h2>
                  <p className="mt-1 text-sm text-secondary">
                    Перед замовленням уточніть доступність, комплектацію та
                    умови отримання моделі.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button to="/contacts" className="flex-1">
                  Як зв’язатися
                </Button>
                <a
                  href={product.url}
                  target="_blank"
                  rel="noreferrer"
                  className="button-motion group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-strong px-5 py-3 font-bold hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-interactive hover:text-brand hover:shadow-md active:translate-y-0 active:scale-[0.98] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5"
                >
                  Сторінка магазину <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="border-y border-default bg-page-alt">
        <div className="container-page grid gap-10 py-14 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
              Технічні дані
            </p>
            <h2 className="mt-3 text-3xl font-bold">Характеристики моделі</h2>
            <p className="mt-4 text-secondary">
              Значення показані у вихідному формулюванні каталогу.
            </p>
          </div>
          <dl className="rounded-2xl border border-default bg-surface px-5">
            {product.specificationsList.map((specification, index) => (
              <SpecificationRow
                key={`${specification.label}-${index}`}
                label={specification.label}
                value={specification.value}
              />
            ))}
          </dl>
        </div>
      </section>

      {product.youtubeUrl && (
        <section className="container-page py-14">
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#111820] p-7 text-white md:flex-row md:items-center md:p-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#ff7d3c]">
                Відео моделі
              </p>
              <h2 className="mt-3 text-3xl font-bold">
                Погляньте на техніку ближче
              </h2>
              <p className="mt-3 max-w-xl text-white/70">
                Відео відкриється на YouTube у новій вкладці.
              </p>
            </div>
            <a
              href={product.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="button-motion inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-3 font-bold text-white shadow-lg hover:-translate-y-0.5 hover:bg-[var(--brand-hover)] hover:shadow-xl active:translate-y-0 active:scale-[0.98]"
            >
              <Play size={19} /> Дивитися огляд
            </a>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section-space bg-page-alt">
          <div className="container-page">
            <div className="mb-8 flex items-end justify-between gap-5">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
                  Схожі за категорією
                </p>
                <h2 className="mt-3 text-3xl font-bold">
                  Інші {product.category.toLowerCase()}
                </h2>
              </div>
              <Link
                className="hidden font-bold text-brand sm:block"
                to={`/catalog/${categoryToSlug(product.category)}`}
              >
                Уся категорія
              </Link>
            </div>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
