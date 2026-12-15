"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-6 text-sm">
      {links.map((link) => {
        const current = link.href === pathname;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
            className={`transition hover:text-ink ${
              current ? "text-ink" : "text-muted"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}