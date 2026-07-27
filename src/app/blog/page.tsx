import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageChrome";
import { AdSlot } from "@/components/ads/AdSlot";
import { PageMotion } from "@/components/ui/PageMotion";
import { Reveal } from "@/components/ui/Reveal";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides on freelance rates, utilisation, late payments, emergency funds and contract maths.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <PageMotion>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Reveal as="header">
          <PageHero
            eyebrow="Blog"
            title="Freelance money notes"
            description="Long-form guides that sit behind the calculators — rates, cash flow, contracts and the boring admin that keeps you solvent."
          />
        </Reveal>
        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HEADER} className="mb-8" />
        <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {posts.map((post, i) => (
            <Reveal key={post.slug} as="li" delayMs={i * 40} className="py-5">
              <Link href={`/blog/${post.slug}`} className="group block">
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)] transition group-hover:text-[var(--accent)]">
                  {post.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-soft)]">
                  {post.description}
                </p>
                <p className="mt-2 font-mono text-xs text-[var(--muted)]">
                  {post.date} · {post.readingTime}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </PageMotion>
  );
}
