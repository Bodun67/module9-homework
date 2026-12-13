"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Огляд" },
  { href: "/subjects", label: "Предмети" },
  { href: "/tasks", label: "Завдання" },
  { href: "/stats", label: "Статистика" },
  { href: "/login", label: "Вхід" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label="Основна навігація">
      {links.map((link) => {
        const active = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
