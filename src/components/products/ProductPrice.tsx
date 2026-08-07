import { formatPrice } from "../../utils/format";

export function ProductPrice({
  price,
  currency = "UAH",
  className = "",
}: {
  price: number | null;
  currency?: string;
  className?: string;
}) {
  return (
    <p
      className={`font-display text-xl font-bold tabular-nums text-price ${className}`}
    >
      {formatPrice(price, currency)}
    </p>
  );
}
