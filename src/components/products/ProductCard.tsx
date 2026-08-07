import { ArrowUpRight, Gauge, Route, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../types/product";
import { getDerivedFilters } from "../../features/products/productData";
import { ProductImage } from "./ProductImage";
import { ProductPrice } from "./ProductPrice";

export function ProductCard({
  product,
  eager = false,
}: {
  product: Product;
  eager?: boolean;
}) {
  const specs = getDerivedFilters(product);
  const metrics = [
    { icon: Zap, value: specs.motorPowerW ? `${specs.motorPowerW} Вт` : null },
    {
      icon: Gauge,
      value: specs.maxSpeedKmh ? `${specs.maxSpeedKmh} км/год` : null,
    },
    { icon: Route, value: specs.rangeKm ? `до ${specs.rangeKm} км` : null },
  ].filter((metric) => metric.value);

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-default bg-surface shadow-card transition duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)]">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-white"
        aria-label={`Переглянути ${product.name}`}
      >
        <ProductImage
          src={product.images[0]}
          alt={product.name}
          eager={eager}
          className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-[var(--overlay)] px-3 py-1.5 text-xs font-bold text-white">
          {product.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold [overflow-wrap:anywhere]">
          <Link
            className="rounded-sm hover:text-brand"
            to={`/product/${product.id}`}
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-secondary">
          {metrics.map(({ icon: Icon, value }) => (
            <span key={value} className="inline-flex items-center gap-1.5">
              <Icon size={16} className="text-brand" aria-hidden="true" />
              {value}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <ProductPrice price={product.price} currency={product.currency} />
          <Link
            to={`/product/${product.id}`}
            aria-label={`Відкрити ${product.name}`}
            className="button-motion grid size-11 shrink-0 place-items-center rounded-xl bg-interactive text-main hover:-translate-y-0.5 hover:scale-105 hover:bg-[var(--brand)] hover:text-white hover:shadow-md active:translate-y-0 active:scale-95 group-hover:bg-[var(--brand)] group-hover:text-white"
          >
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
