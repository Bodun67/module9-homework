import Link from "next/link";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="page-shell not-found-shell">
      <Card className="not-found-card">
        <p className="eyebrow">404 · СТОРІНКУ НЕ ЗНАЙДЕНО</p>
        <h1>Такої сторінки немає</h1>
        <p>Повернися до огляду витрат, щоб продовжити роботу з бюджетом.</p>
        <Link className="button button--primary" href="/#overview">На головну</Link>
      </Card>
    </main>
  );
}
