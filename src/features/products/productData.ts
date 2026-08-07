import rawProducts from "../../data/products.json";
import type { DerivedProductFilters, Product } from "../../types/product";

export const products = Object.freeze(
  (rawProducts as Product[]).map((product) => Object.freeze(product)),
);
export const categories = Object.freeze([
  ...new Set(products.map((product) => product.category)),
]);

const slugOverrides: Record<string, string> = {
  Електровелосипеди: "elektrovelosypedy",
  Електромопеди: "elektromopedy",
  Електроскутери: "elektroskutery",
  Електротрицикли: "elektrotrytsykly",
};

export const categoryToSlug = (category: string) =>
  slugOverrides[category] ?? `category-${encodeURIComponent(category)}`;
export const categoryFromSlug = (slug: string) =>
  categories.find((category) => categoryToSlug(category) === slug);
export const getProductById = (id: number) =>
  products.find((product) => product.id === id);
export const getProductsByCategory = (category: string) =>
  products.filter((product) => product.category === category);

const numberFromText = (value?: string) => {
  const match = value?.replace(",", ".").match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
};

const batteryCapacityFromText = (value?: string) => {
  const match = value?.replace(",", ".").match(/(\d+(?:\.\d+)?)\s*[АA]h/i);
  return match ? Number(match[1]) : null;
};

export const getDerivedFilters = (product: Product): DerivedProductFilters => ({
  motorPowerW: product.filters.motorPowerW,
  maxSpeedKmh: product.filters.maxSpeedKmh,
  rangeKm:
    product.filters.rangeKm ?? numberFromText(product.specifications.range),
  payloadKg:
    product.filters.payloadKg ?? numberFromText(product.specifications.payload),
  batteryVoltageV: product.filters.batteryVoltageV,
  batteryCapacityAh:
    product.filters.batteryCapacityAh ??
    batteryCapacityFromText(product.specifications.battery),
});

// Deterministic editorial sample: one first product per category, then earliest IDs.
export const getFeaturedProducts = (limit = 4) => {
  const categoryPicks = categories
    .map((category) => getProductsByCategory(category)[0])
    .filter(Boolean);
  const pickedIds = new Set(categoryPicks.map((product) => product.id));
  return [
    ...categoryPicks,
    ...products.filter((product) => !pickedIds.has(product.id)),
  ].slice(0, limit);
};

export const getRelatedProducts = (product: Product, limit = 3) =>
  products
    .filter(
      (candidate) =>
        candidate.category === product.category && candidate.id !== product.id,
    )
    .slice(0, limit);

export const priceRange = {
  min: Math.min(...products.flatMap((product) => product.price ?? [])),
  max: Math.max(...products.flatMap((product) => product.price ?? [])),
};

const numericRange = (key: keyof DerivedProductFilters) => {
  const values = products
    .map((product) => getDerivedFilters(product)[key])
    .filter((value): value is number => value !== null);
  return { min: Math.min(...values), max: Math.max(...values) };
};

export const availableFilterRanges = {
  motorPowerW: numericRange("motorPowerW"),
  maxSpeedKmh: numericRange("maxSpeedKmh"),
  rangeKm: numericRange("rangeKm"),
  payloadKg: numericRange("payloadKg"),
  batteryVoltageV: numericRange("batteryVoltageV"),
  batteryCapacityAh: numericRange("batteryCapacityAh"),
};
