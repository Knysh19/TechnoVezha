export const formatPrice = (value: number | null, currency = 'UAH') =>
  value === null
    ? 'Ціну уточнюйте'
    : new Intl.NumberFormat('uk-UA', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value)

export const pluralizeModels = (count: number) => {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return `${count} модель`
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} моделі`
  return `${count} моделей`
}
