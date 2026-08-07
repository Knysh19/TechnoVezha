import { ArrowLeft } from "lucide-react";
import { RouteMeta } from "../app/RouteMeta";
import { Button } from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="container-page grid min-h-[65dvh] place-items-center py-16 text-center">
      <RouteMeta
        title="Сторінку не знайдено"
        description="Запитаної сторінки не існує."
      />
      <div>
        <p className="font-display text-8xl font-bold text-brand">404</p>
        <h1 className="mt-5 text-4xl font-bold">Сторінку не знайдено</h1>
        <p className="mx-auto mt-4 max-w-lg text-secondary">
          Можливо, адресу введено з помилкою або сторінку переміщено.
        </p>
        <Button to="/" className="mt-8">
          <ArrowLeft size={18} /> На головну
        </Button>
      </div>
    </div>
  );
}
