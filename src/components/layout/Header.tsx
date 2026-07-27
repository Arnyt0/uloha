"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_NAME } from "@/lib/tools";
import { useCurrency } from "@/lib/currency-context";
import type { CurrencyCode } from "@/lib/format";

const NAV = [
  { href: "/tools/freelance-hourly-rate", label: "Tools" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
            {SITE_NAME}
          </span>
          <span className="hidden text-xs text-[var(--muted)] sm:inline">
            freelance money tools
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/blog"
                ? pathname.startsWith("/blog")
                : item.href.startsWith("/tools")
                  ? pathname.startsWith("/tools")
                  : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm ${
                  active
                    ? "text-[var(--accent)] font-medium"
                    : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <CurrencySelect value={currency} onChange={setCurrency} />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <CurrencySelect value={currency} onChange={setCurrency} />
          <button
            type="button"
            className="rounded border border-[var(--border)] px-2.5 py-1.5 text-sm text-[var(--ink)]"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-sm text-[var(--ink)]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function CurrencySelect({
  value,
  onChange,
}: {
  value: CurrencyCode;
  onChange: (c: CurrencyCode) => void;
}) {
  return (
    <label className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
      <span className="sr-only">Currency</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as CurrencyCode)}
        className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-sm text-[var(--ink)]"
        aria-label="Select currency"
      >
        <option value="EUR">EUR €</option>
        <option value="GBP">GBP £</option>
        <option value="USD">USD $</option>
      </select>
    </label>
  );
}
