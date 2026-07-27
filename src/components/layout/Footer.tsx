import Link from "next/link";
import { SITE_NAME, TOOLS } from "@/lib/tools";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--surface-muted)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
            {SITE_NAME}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--ink-soft)]">
            Calculators for freelancers and contractors. Every result shows the
            formula used — estimates only, not financial advice.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Tools
          </p>
          <ul className="mt-3 space-y-1.5">
            {TOOLS.slice(0, 5).map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={tool.href}
                  className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent)]"
                >
                  {tool.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Site
          </p>
          <ul className="mt-3 space-y-1.5">
            {[
              ["/blog", "Blog"],
              ["/about", "About"],
              ["/contact", "Contact"],
              ["/privacy", "Privacy"],
              ["/terms", "Terms"],
              ["/disclaimer", "Disclaimer"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent)]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-[var(--muted)] sm:px-6">
          © {new Date().getFullYear()} {SITE_NAME}. Estimates only — not tax,
          legal or financial advice.
        </p>
      </div>
    </footer>
  );
}
