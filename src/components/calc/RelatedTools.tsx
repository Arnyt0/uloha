import Link from "next/link";
import { ToolIcon } from "@/components/icons/ToolIcons";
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
              className="tool-tile group flex h-full gap-3 border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <ToolIcon
                slug={tool.slug}
                className="tool-icon h-9 w-9 shrink-0 text-[var(--ink)]"
              />
              <span>
                <span className="block text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {tool.shortName}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[var(--ink-soft)]">
                  {tool.description}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
