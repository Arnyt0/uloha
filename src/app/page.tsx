import Image from "next/image";
import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { ToolIcon } from "@/components/icons/ToolIcons";
import { Reveal } from "@/components/ui/Reveal";
import { getLatestPosts } from "@/lib/blog";
import { SITE_NAME, TOOLS } from "@/lib/tools";

export default function HomePage() {
  const posts = getLatestPosts(3);

  return (
    <div>
      <section className="relative min-h-[78vh] overflow-hidden border-b border-[var(--border)]">
        <Image
          src="/images/hero-desk.jpg"
          alt="Desk with ledger, calculator and invoices for freelance rate work"
          fill
          priority
          className="hero-ken object-cover object-[center_35%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(8,18,30,0.88) 0%, rgba(8,18,30,0.72) 42%, rgba(8,18,30,0.28) 72%, rgba(8,18,30,0.12) 100%)",
          }}
        />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-14 pt-24 sm:px-6 sm:pb-16">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-hot)]">
            Freelancers & contractors
          </p>
          <h1 className="animate-rise mt-3 max-w-2xl font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
            {SITE_NAME}
          </h1>
          <div className="animate-rule mt-5 h-[3px] w-24 bg-[var(--accent-hot)]" />
          <p className="animate-rise-delay mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Money tools that show their working — rates, utilisation, runway and
            margin, with every formula printed under the result.
          </p>
          <div className="animate-rise-late mt-8 flex flex-wrap gap-3">
            <Link
              href="/tools/freelance-hourly-rate"
              className="btn-primary bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white"
            >
              Open hourly rate calculator
            </Link>
            <Link
              href="/blog"
              className="border border-white/35 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/18"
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
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Toolkit
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--ink)]">
                  All 9 calculators
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[var(--ink-soft)]">
                  Built for UK, EU and US freelancers. Results update as you type —
                  no submit button, no black box.
                </p>
              </div>
              <div className="float-badge hidden items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--ink-soft)] sm:flex">
                <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" />
                live browser maths
              </div>
            </div>
          </Reveal>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool, i) => (
              <Reveal key={tool.slug} as="li" delayMs={i * 45}>
                <Link href={tool.href} className="tool-tile group flex h-full flex-col border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="tool-icon text-[var(--ink)]">
                      <ToolIcon
                        slug={tool.slug}
                        className="icon-draw h-11 w-11"
                        title={tool.shortName}
                      />
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {tool.shortName}
                  </span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {tool.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                    Open tool
                    <span aria-hidden className="transition group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </section>

        <Reveal as="section" className="mt-16" variant="left">
          <div className="grid gap-6 overflow-hidden border border-[var(--border)] bg-[var(--ink)] text-[var(--surface)] md:grid-cols-[1.1fr_0.9fr]">
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-hot)]">
                Why the formulas stay visible
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold sm:text-3xl">
                Arithmetic you can audit — not a mystery SaaS widget.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
                Every panel prints the substituted equation under the answer. If a
                number looks off, you can see which input drove it.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex text-sm font-medium text-[var(--accent-hot)] hover:underline"
              >
                Suggest a correction →
              </Link>
            </div>
            <div className="relative min-h-[180px] border-t border-white/10 md:border-l md:border-t-0">
              <div className="absolute inset-0 opacity-40">
                <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden>
                  <defs>
                    <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="1" fill="#9fb4c7" />
                    </pattern>
                  </defs>
                  <rect width="400" height="220" fill="url(#dots)" />
                  <path
                    d="M40 160 C90 150, 110 80, 160 90 S240 170, 300 110"
                    fill="none"
                    stroke="#0b6e7a"
                    strokeWidth="3"
                    strokeDasharray="8 6"
                    className="animate-rule"
                    style={{ animationDuration: "1.4s" }}
                  />
                  <circle cx="300" cy="110" r="7" fill="#d97706" />
                  <text x="40" y="48" fill="#cfe8eb" fontFamily="monospace" fontSize="12">
                    rate = gross ÷ billableHours
                  </text>
                  <text x="40" y="72" fill="#9fb4c7" fontFamily="monospace" fontSize="11">
                    utilisation ≠ 100%
                  </text>
                </svg>
              </div>
              <div className="relative flex h-full flex-col justify-end p-6 font-mono text-xs text-white/70 sm:p-8">
                <p>billableHours = weeks × hours × util</p>
                <p className="mt-1 text-[var(--accent-hot)]">hourly = requiredGross / billableHours</p>
              </div>
            </div>
          </div>
        </Reveal>

        <section className="mt-16">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
              Latest from the blog
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              Practical rate, cash-flow and contract notes — not generic hustle tips.
            </p>
          </Reveal>
          <ul className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {posts.map((post, i) => (
              <Reveal key={post.slug} as="li" delayMs={i * 60}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <span className="flex items-start gap-3">
                    <span
                      className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] text-[var(--accent)] transition group-hover:border-[var(--accent)]"
                      aria-hidden
                    >
                      ¶
                    </span>
                    <span>
                      <span className="block font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                        {post.title}
                      </span>
                      <span className="mt-1 block text-sm text-[var(--ink-soft)]">
                        {post.description}
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 pl-11 font-mono text-xs text-[var(--muted)] sm:pl-0">
                    {post.date} · {post.readingTime}
                  </span>
                </Link>
              </Reveal>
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
