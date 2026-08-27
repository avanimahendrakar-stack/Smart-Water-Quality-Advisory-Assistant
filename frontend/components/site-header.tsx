"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/plants", label: "Plants" },
  { href: "/tours", label: "Tours" },
  { href: "/water", label: "Water AI" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About AYUSH" }
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-20 mx-auto flex w-full max-w-7xl flex-col gap-5 rounded-[2rem] border border-forest-900/10 bg-white/70 px-5 py-4 shadow-glow backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:rounded-full">
      <div className="flex items-center gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-forest-700 to-forest-500 font-semibold text-white">
          VJ
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-amberleaf">Virtual Herbal Garden</p>
          <h1 className="font-serif text-2xl text-forest-900">Vana Jyoti</h1>
        </div>
      </div>
      <nav className="flex flex-wrap gap-2 text-sm text-forest-700">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "rounded-full px-4 py-2",
              pathname === item.href
                ? "bg-forest-700 text-white shadow-md"
                : "hover:bg-forest-100 hover:text-forest-900"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
