import {
  ArrowUpRight,
  CircleAlert,
  MessageSquareText,
  Search,
  Store,
} from "lucide-react";
import { RouteMeta } from "../app/RouteMeta";
import { Button } from "../components/ui/Button";
import { PageHeader } from "../components/ui/PageHeader";

export default function ContactsPage() {
  return (
    <>
      <RouteMeta
        title="Контакти"
        description="Контактна сторінка магазину електротранспорту Техновежа."
      />
      <PageHeader
        eyebrow="Перед покупкою"
        title="Зв’язок із Техновежею"
        description="Підготуйте назву моделі та ключові питання — так консультація буде предметною й швидшою."
      />
      <section className="container-page section-space">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0 rounded-3xl border border-default bg-surface p-6 shadow-card sm:p-7 md:p-10">
            <Store size={34} className="text-brand" />
            <h2 className="mt-7 text-3xl font-bold [overflow-wrap:anywhere]">
              Офіційний сайт магазину
            </h2>
            <p className="mt-4 max-w-xl text-secondary">
              У наданих матеріалах не опубліковано підтверджених телефону,
              електронної пошти чи адреси. Тому ми не показуємо вигадані
              контакти.
            </p>
            <a
              href="https://technovezha.store"
              target="_blank"
              rel="noreferrer"
              className="button-motion mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-3 text-center font-bold text-white shadow-lg hover:-translate-y-0.5 hover:bg-[var(--brand-hover)] hover:shadow-xl active:translate-y-0 active:scale-[0.98] sm:w-auto sm:px-5"
            >
              Перейти на technovezha.store{" "}
              <ArrowUpRight size={18} className="shrink-0" />
            </a>
          </div>
          <aside className="rounded-3xl border border-default bg-page-alt p-7 md:p-10">
            <CircleAlert size={30} className="text-brand" />
            <h2 className="mt-6 text-2xl font-bold">Перед передачею коштів</h2>
            <p className="mt-3 text-secondary">
              Переконайтеся, що спілкуєтеся з представником магазину через
              актуальний офіційний канал, і підтвердьте всі умови замовлення.
            </p>
          </aside>
        </div>
        <div className="mt-14">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
            Підготуйтеся до розмови
          </p>
          <h2 className="mt-3 text-3xl font-bold">Що варто запитати</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {[
              [
                Search,
                "Про модель",
                "Уточніть актуальну наявність, колір, комплектацію та відповідність характеристик вашим маршрутам.",
              ],
              [
                MessageSquareText,
                "Про отримання",
                "Запитайте про спосіб, термін і вартість доставки, оплату та порядок перевірки техніки.",
              ],
            ].map(([Icon, title, text]) => {
              const ItemIcon = Icon as typeof Search;
              return (
                <article
                  key={String(title)}
                  className="rounded-2xl border border-default bg-surface p-6"
                >
                  <ItemIcon size={26} className="text-brand" />
                  <h3 className="mt-6 text-xl font-bold">{String(title)}</h3>
                  <p className="mt-3 text-secondary">{String(text)}</p>
                </article>
              );
            })}
          </div>
        </div>
        <div className="mt-12">
          <Button to="/catalog">Обрати модель у каталозі</Button>
        </div>
      </section>
    </>
  );
}
