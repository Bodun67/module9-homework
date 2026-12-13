"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const items = [
  { href: "/#overview", hash: "#overview", label: "Огляд" },
  { href: "/#add-expense", hash: "#add-expense", label: "Додати витрату" },
  { href: "/#history", hash: "#history", label: "Історія" },
];

export function Navigation() {
  const [active, setActive] = useState("#overview");

  useEffect(() => {
    const update = () => setActive(window.location.hash || "#overview");
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return (
    <nav className="site-nav" aria-label="Основна навігація">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={active === item.hash ? "location" : undefined}
          onClick={() => setActive(item.hash)}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
