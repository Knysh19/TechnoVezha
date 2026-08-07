import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="border-b border-default bg-page-alt">
      <div className="container-page py-12 md:py-16">
        {eyebrow && (
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
        )}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight [overflow-wrap:anywhere] sm:text-4xl md:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-base text-secondary sm:text-lg">
                {description}
              </p>
            )}
          </div>
          {actions}
        </div>
      </div>
    </header>
  );
}
