export function SpecificationRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="grid gap-1 border-b border-default py-4 last:border-0 sm:grid-cols-[minmax(140px,0.7fr)_1.6fr] sm:gap-6">
      <dt className="font-semibold text-secondary">{label}</dt>
      <dd className="m-0 text-main">{value}</dd>
    </div>
  );
}
