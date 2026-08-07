import { Link } from "react-router-dom";
import {
  categories,
  categoryToSlug,
} from "../../features/products/productData";
import { Logo } from "../ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-default bg-page-alt">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-md text-secondary">
            Спеціалізований вибір електротранспорту з реальними
            характеристиками, фото та оглядами моделей.
          </p>
        </div>
        <div>
          <h2 className="text-base font-bold">Навігація</h2>
          <ul className="mt-4 space-y-2 text-secondary">
            <li>
              <Link className="hover:text-brand" to="/catalog">
                Каталог
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand" to="/delivery">
                Доставка й оплата
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand" to="/contacts">
                Контакти
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold">Категорії</h2>
          <ul className="mt-4 space-y-2 text-secondary">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  className="hover:text-brand"
                  to={`/catalog/${categoryToSlug(category)}`}
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-default">
        <div className="container-page flex flex-col gap-2 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Техновежа</p>
          <p>Інформація про характеристики взята з каталогу магазину.</p>
        </div>
      </div>
    </footer>
  );
}
