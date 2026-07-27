import Link from "next/link";
import { LogoMark, ToolIcon } from "@/components/icons/ToolIcons";
import { SITE_OPERATOR } from "@/lib/site";
import { SITE_NAME, TOOLS } from "@/lib/tools";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--ink)] text-[var(--surface)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-8 w-8 text-[var(--accent)]" />
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold">
              {SITE_NAME}
            </p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            Calculators for freelancers and contractors. Every result shows the
            formula used — estimates only, not financial advice.
          </p>
          <p className="mt-4 text-sm text-white/70">
            {SITE_OPERATOR.tradingName}
            <br />
            <a
              href={SITE_OPERATOR.mailto}
              className="text-[var(--accent-hot)] hover:underline"
            >
              {SITE_OPERATOR.email}
            </a>
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-hot)]">
            Tools
          </p>
          <ul className="mt-3 space-y-2">
            {TOOLS.slice(0, 5).map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={tool.href}
                  className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"
                >
                  <ToolIcon slug={tool.slug} className="h-4 w-4 opacity-80" />
                  {tool.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-hot)]">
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
                  className="text-sm text-white/75 transition hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/45 sm:px-6">
          © {new Date().getFullYear()} {SITE_NAME} · {SITE_OPERATOR.tradingName}.
          Estimates only — not tax, legal or financial advice.
        </p>
      </div>
    </footer>
  );
}
