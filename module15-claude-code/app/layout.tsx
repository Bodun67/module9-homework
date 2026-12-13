import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Кишеньковий бюджет",
  description: "Навчальний застосунок для обліку щоденних витрат.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk">
      <body>
        <header className="site-header">
          <Link className="brand" href="/#overview" aria-label="Кишеньковий бюджет — на головну">
            <span className="brand-mark" aria-hidden="true">₴</span>
            <span>Кишеньковий <strong>бюджет</strong></span>
          </Link>
          <Navigation />
          <span className="account-status"><span aria-hidden="true" /> Особистий простір</span>
        </header>
        {children}
        <footer className="site-footer">Демонстраційні записи завантажуються з єдиного файлу даних.</footer>
      </body>
    </html>
  );
}
