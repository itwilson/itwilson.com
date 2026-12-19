"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/work", label: "The work" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Say hello" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="flex min-h-[72px] flex-wrap items-center gap-x-xl px-gutter">
      <Link
        href="/"
        aria-label="Ian Wilson, home"
        className="inline-flex min-h-[44px] items-center font-display text-lg leading-none font-bold uppercase hover:text-night-accent active:translate-y-[1px]"
      >
        Ian Wilson
      </Link>
      <nav
        aria-label="Primary"
        className="flex flex-wrap gap-x-md text-sm font-medium sm:ml-auto sm:gap-x-xl print:hidden"
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={
              pathname === href
                ? "page"
                : pathname.startsWith(`${href}/`)
                  ? "true"
                  : undefined
            }
            className="inline-flex min-h-[44px] items-center whitespace-nowrap hover:text-night-accent hover:underline active:translate-y-[1px] aria-[current]:text-night-accent"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
