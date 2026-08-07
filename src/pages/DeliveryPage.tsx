import {
  Banknote,
  CheckCircle2,
  ClipboardCheck,
  Package,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { RouteMeta } from "../app/RouteMeta";
import { Button } from "../components/ui/Button";
import { PageHeader } from "../components/ui/PageHeader";

export default function DeliveryPage() {
  return (
    <>
      <RouteMeta
        title="Доставка й оплата"
        description="Що варто уточнити щодо доставки, комплектації та оплати електротранспорту."
      />
      <PageHeader
        eyebrow="Підготовка до покупки"
        title="Доставка й оплата"
        description="Конкретний спосіб, вартість і термін отримання залежать від обраної моделі та мають бути підтверджені магазином перед оплатою."
      />
      <section className="container-page section-space">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [
              Truck,
              "Узгодьте доставку",
              "Назвіть населений пункт і модель, щоб отримати актуальні умови перевезення.",
            ],
            [
              ClipboardCheck,
              "Перевірте комплектацію",
              "До оплати зафіксуйте комплектацію, колір і додаткові деталі замовлення.",
            ],
            [
              Banknote,
              "Підтвердьте оплату",
              "Використовуйте лише спосіб оплати, який магазин підтвердив під час консультації.",
            ],
          ].map(([Icon, title, text]) => {
            const ItemIcon = Icon as typeof Truck;
            return (
              <article
                key={String(title)}
                className="rounded-2xl border border-default bg-surface p-6 shadow-card"
              >
                <ItemIcon size={28} className="text-brand" />
                <h2 className="mt-8 text-xl font-bold">{String(title)}</h2>
                <p className="mt-3 text-secondary">{String(text)}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-14 grid gap-10 rounded-3xl border border-default bg-page-alt p-7 lg:grid-cols-2 lg:p-10">
          <div>
            <Package size={34} className="text-brand" />
            <h2 className="mt-6 text-3xl font-bold">
              Що перевірити під час отримання
            </h2>
            <p className="mt-4 text-secondary">
              Огляньте техніку до завершення отримання — це допоможе одразу
              зафіксувати можливі питання.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              "Відповідність назви моделі та комплектації",
              "Стан рами, коліс, освітлення й зовнішніх елементів",
              "Наявність зарядного пристрою та супровідних матеріалів",
              "Узгоджені з магазином документи",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-price"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#111820] p-7 text-white sm:flex-row sm:items-center">
          <div className="flex gap-4">
            <ShieldCheck className="shrink-0 text-[#ff7d3c]" />
            <div>
              <h2 className="text-xl font-bold">Умови мають бути прозорими</h2>
              <p className="mt-1 max-w-xl text-white/70">
                Не спирайтеся на непідтверджені строки чи тарифи — уточніть їх
                для конкретної моделі.
              </p>
            </div>
          </div>
          <Button to="/contacts" className="shrink-0">
            Контакти
          </Button>
        </div>
      </section>
    </>
  );
}
