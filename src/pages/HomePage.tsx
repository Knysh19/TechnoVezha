import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BatteryCharging,
  Gauge,
  Scale,
  Settings2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ProductGrid } from "../components/products/ProductGrid";
import { ProductImage } from "../components/products/ProductImage";
import { Button } from "../components/ui/Button";
import { Reveal } from "../components/ui/Reveal";
import { RouteMeta } from "../app/RouteMeta";
import {
  categories,
  categoryToSlug,
  getFeaturedProducts,
  getProductsByCategory,
  products,
} from "../features/products/productData";
import { pluralizeModels } from "../utils/format";

const categoryIcons = [BatteryCharging, Gauge, Scale, Settings2];

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const featured = getFeaturedProducts(4);
  const heroProduct =
    products.find((product) => product.images.length > 2) ?? products[0];
  const videoProduct = products.find((product) => product.youtubeUrl);

  return (
    <>
      <RouteMeta
        title="Електротранспорт для міста й роботи"
        description="Електровелосипеди, мопеди, скутери та трицикли з реальними цінами й характеристиками."
      />
      <section className="relative overflow-hidden border-b border-default bg-page-alt">
        <div
          className="technical-grid absolute inset-0 opacity-[0.22] [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="container-page relative grid min-h-[calc(100dvh-112px)] items-center gap-10 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
          <motion.div
            className="min-w-0"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-lg border border-default bg-surface px-3 py-2 text-sm font-bold text-secondary">
              <span className="size-2 rounded-full bg-[var(--brand)]" />{" "}
              Електрична мобільність без здогадок
            </p>
            <h1 className="max-w-3xl text-[clamp(1.9rem,9.3vw,4rem)] font-bold leading-[1.05] tracking-[-0.035em]">
              Техніка, яку обирають{" "}
              <span className="text-brand">
                за <span className="whitespace-nowrap">характеристиками</span>
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-secondary sm:text-lg md:text-xl">
              Порівнюйте потужність, запас ходу, батарею та вантажопідйомність.
              У каталозі — реальні моделі для міста, щоденних поїздок і
              практичних задач.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/catalog">
                Перейти до каталогу <ArrowRight size={19} />
              </Button>
              <Button
                to={`/catalog/${categoryToSlug(heroProduct.category)}`}
                variant="outline"
              >
                Дивитися {heroProduct.category.toLowerCase()}
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-secondary">
              <span>
                <strong className="text-main">{products.length}</strong> моделей
                у каталозі
              </span>
              <span>
                <strong className="text-main">{categories.length}</strong>{" "}
                категорії
              </span>
            </div>
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="relative min-w-0"
          >
            <div className="absolute -inset-8 -z-10 rounded-full bg-[var(--brand)] opacity-10 blur-3xl" />
            <Link
              to={`/product/${heroProduct.id}`}
              className="group block overflow-hidden rounded-3xl border border-default bg-white p-5 shadow-raised"
            >
              <ProductImage
                src={heroProduct.images[0]}
                alt={heroProduct.name}
                eager
                className="aspect-[4/3] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="flex items-end justify-between gap-4 rounded-2xl bg-[#111820] p-5 text-white">
                <div>
                  <p className="text-sm text-white/65">Модель із каталогу</p>
                  <h2 className="mt-1 text-xl font-bold">{heroProduct.name}</h2>
                </div>
                <span className="grid size-11 place-items-center rounded-xl bg-[var(--brand)]">
                  <ArrowRight size={20} />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section-space">
        <Reveal className="container-page">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
              Напрями
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Оберіть свій формат руху
            </h2>
            <p className="mt-4 text-secondary">
              Категорії сформовані безпосередньо з актуального каталогу.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const Icon = categoryIcons[index % categoryIcons.length];
              return (
                <Link
                  key={category}
                  to={`/catalog/${categoryToSlug(category)}`}
                  className="group rounded-2xl border border-default bg-surface p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-[var(--brand)]"
                >
                  <Icon size={28} className="text-brand" />
                  <h3 className="mt-10 text-xl font-bold group-hover:text-brand">
                    {category}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {pluralizeModels(getProductsByCategory(category).length)}
                  </p>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="section-space bg-page-alt">
        <Reveal className="container-page">
          <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
                Обрані моделі
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Почніть знайомство з каталогом
              </h2>
            </div>
            <Button to="/catalog" variant="outline">
              Усі моделі <ArrowRight size={18} />
            </Button>
          </div>
          <ProductGrid products={featured} />
        </Reveal>
      </section>

      <section className="section-space">
        <Reveal className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
              Як обирати
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              П’ять параметрів, що справді важливі
            </h2>
            <p className="mt-4 text-secondary">
              Почніть зі сценарію використання, а вже потім порівнюйте цифри.
              Так легше відсіяти моделі, які не відповідають вашим задачам.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [
                Gauge,
                "Швидкість",
                "Оцініть не лише максимум, а й комфортний темп для ваших маршрутів.",
              ],
              [
                BatteryCharging,
                "Батарея і пробіг",
                "Зіставте місткість акумулятора із щоденною відстанню та можливістю заряджання.",
              ],
              [
                Scale,
                "Навантаження",
                "Врахуйте вагу водія, пасажира та вантажу — особливо для трициклів.",
              ],
              [
                Wrench,
                "Підвіска й гальма",
                "Тип дороги визначає вимоги до амортизації, коліс і гальмівної системи.",
              ],
            ].map(([Icon, title, text]) => (
              <article
                key={String(title)}
                className="rounded-2xl border border-default bg-surface p-6"
              >
                <Icon size={25} className="text-brand" />
                <h3 className="mt-6 text-xl font-bold">{String(title)}</h3>
                <p className="mt-2 text-secondary">{String(text)}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {videoProduct?.youtubeUrl && (
        <section className="section-space bg-[#111820] text-white">
          <Reveal className="container-page grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#ff7d3c]">
                Відеоогляди
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Подивіться модель у русі
              </h2>
              <p className="mt-4 max-w-xl text-white/70">
                Для частини товарів доступні реальні короткі відеоогляди. Вони
                допомагають оцінити посадку, пропорції та деталі техніки.
              </p>
              <a
                className="button-motion group mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-3 font-bold text-white shadow-lg hover:-translate-y-0.5 hover:bg-[var(--brand-hover)] hover:shadow-xl active:translate-y-0 active:scale-[0.98] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5"
                href={videoProduct.youtubeUrl}
                target="_blank"
                rel="noreferrer"
              >
                Огляд {videoProduct.name} <ArrowRight size={18} />
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl bg-white p-4">
              <ProductImage
                src={videoProduct.images[0]}
                alt={videoProduct.name}
                className="aspect-[16/10] w-full object-contain"
              />
            </div>
          </Reveal>
        </section>
      )}

      <section className="section-space">
        <Reveal className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-default bg-surface px-6 py-12 shadow-card md:px-12">
            <ShieldCheck size={42} className="text-brand" />
            <h2 className="mt-7 max-w-2xl text-3xl font-bold md:text-4xl">
              Порівнюйте дані, а не рекламні обіцянки
            </h2>
            <p className="mt-4 max-w-2xl text-secondary">
              У картці кожної моделі зібрані опис, оригінальні характеристики,
              фото та відео — якщо воно доступне в каталозі.
            </p>
            <Button to="/catalog" className="mt-8">
              Знайти свою модель <ArrowRight size={18} />
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
