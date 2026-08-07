import type { Product } from "../../types/product";
import { ProductCard } from "./ProductCard";

export function ProductGrid({
  products,
  eagerCount = 0,
  className = "",
}: {
  products: readonly Product[];
  eagerCount?: number;
  className?: string;
}) {
  return (
    <div
      className={`grid min-w-0 gap-5 ${className || "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}`}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          eager={index < eagerCount}
        />
      ))}
    </div>
  );
}
