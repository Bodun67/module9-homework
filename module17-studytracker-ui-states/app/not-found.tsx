import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-content">
      <h1>Сторінку не знайдено</h1>
      <p>Такого маршруту немає у StudyTracker.</p>
      <Link href="/">Повернутися на головну</Link>
    </main>
  );
}
