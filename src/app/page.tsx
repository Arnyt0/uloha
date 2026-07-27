import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { getLatestPosts } from "@/lib/blog";
import { SITE_NAME, TOOLS } from "@/lib/tools";

export default function HomePage() {
  const posts = getLatestPosts(3);

  return (
    <div>
      <section
        className="relative overflow-hidden border-b border-[var(--border)]"
        style={{ background: "var(--hero-wash)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Freelancers & contractors
          </p>
          <h1 className="animate-rise mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl md:text-6xl">
            {SITE_NAME}
          </h1>
          <div className="animate-rule mt-5 h-px w-28 bg-[var(--accent)]" />
          <p className="animate-rise-delay mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
            Money tools that show their working. Set rates, compare contract vs
            permanent, price time off, and check project margin — every result
            includes the formula that produced it.
          </p>
          <div className="animate-rise-delay mt-8 flex flex-wrap gap-3">
            <Link
              href="/tools/freelance-hourly-rate"
              className="bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:brightness-110"
            >
              Open hourly rate calculator
            </Link>
            <Link
              href="/blog"
              className="border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
            >
              Read the guides
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <AdSlot
          slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HEADER}
          className="mb-10"
          label="Advertisement"
        />

        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
                All 9 calculators
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ink-soft)]">
                Built for UK, EU and US freelancers. Pick a tool — results update
                live, formulas stay visible.
              </p>
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool, i) => (
              <li key={tool.slug}>
                <Link
                  href={tool.href}
                  className="group flex h-full flex-col border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    Tool {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {tool.shortName}
                  </span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {tool.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)]">
            Latest from the blog
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            Practical rate, cash-flow and contract notes — not generic hustle tips.
          </p>
          <ul className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="font-medium text-[var(--ink)] hover:text-[var(--accent)]">
                    {post.title}
                  </span>
                  <span className="shrink-0 text-xs text-[var(--muted)]">
                    {post.date} · {post.readingTime}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/blog"
            className="mt-4 inline-block text-sm font-medium text-[var(--accent)]"
          >
            View all articles →
          </Link>
        </section>

        <AdSlot
          slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE}
          className="mt-12"
        />
      </div>
    </div>
  );
}
