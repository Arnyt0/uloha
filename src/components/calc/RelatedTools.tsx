import Link from "next/link";
import type { ToolMeta } from "@/lib/tools";

export function RelatedTools({ tools }: { tools: ToolMeta[] }) {
  return (
    <section className="mt-12">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)]">
        Related tools
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {tools.map((tool) => (
          <li key={tool.slug}>
            <Link
              href={tool.href}
              className="block h-full border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:border-[var(--accent)] hover:bg-[var(--surface-muted)]"
            >
              <p className="text-sm font-semibold text-[var(--ink)]">
                {tool.shortName}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-soft)]">
                {tool.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
