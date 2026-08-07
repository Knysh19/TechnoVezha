import { ImageOff } from "lucide-react";
import { useState } from "react";

export function ProductImage({
  src,
  alt,
  eager = false,
  className = "",
}: {
  src?: string;
  alt: string;
  eager?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed)
    return (
      <div
        className={`grid place-items-center bg-interactive text-muted ${className}`}
        role="img"
        aria-label={`Зображення «${alt}» недоступне`}
      >
        <ImageOff size={34} />
        <span className="sr-only">Зображення недоступне</span>
      </div>
    );
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
