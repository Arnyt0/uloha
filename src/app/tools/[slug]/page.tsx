import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { Faq } from "@/components/calc/Faq";
import { RelatedTools } from "@/components/calc/RelatedTools";
import { ContentSection, PageHero } from "@/components/ui/PageChrome";
import { PageMotion } from "@/components/ui/PageMotion";
import { TOOL_COMPONENTS } from "@/components/tools/registry";
import { TOOL_CONTENT } from "@/lib/tool-content";
import { TOOLS, getTool, relatedTools, type ToolSlug } from "@/lib/tools";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return { title: "Tool not found" };
  return {
    title: tool.name,
    description: tool.description,
    alternates: { canonical: tool.href },
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool || !(slug in TOOL_COMPONENTS)) notFound();

  const typedSlug = slug as ToolSlug;
  const Calculator = TOOL_COMPONENTS[typedSlug];
  const content = TOOL_CONTENT[typedSlug];
  const related = relatedTools(typedSlug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    description: tool.description,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://uloha-sepia.vercel.app"}${tool.href}`,
  };

  return (
    <PageMotion>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Calculator"
        title={tool.name}
        description={tool.description}
        toolSlug={typedSlug}
      />

      <Calculator />

      <AdSlot
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE}
        className="mt-10"
      />

      <ContentSection title="How this works">
        {content.howItWorks.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </ContentSection>

      <ContentSection title="Worked example">
        {content.workedExample.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </ContentSection>

      <ContentSection title="What this doesn’t account for">
        <ul className="list-disc space-y-2 pl-5">
          {content.limitations.map((item) => (
            <li key={item.slice(0, 24)}>{item}</li>
          ))}
        </ul>
      </ContentSection>

      <Faq items={content.faqs} />
      <RelatedTools tools={related} />

      <AdSlot
        slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR}
        className="mt-12"
      />
    </div>
    </PageMotion>
  );
}