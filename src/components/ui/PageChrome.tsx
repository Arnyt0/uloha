type SectionProps = {
  title: string;
  children: React.ReactNode;
};

export function ContentSection({ title, children }: SectionProps) {
  return (
    <section className="mt-12">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)]">
        {title}
      </h2>
      <div className="prose-tool mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
        {children}
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mb-8 max-w-3xl">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-[var(--ink-soft)]">
        {description}
      </p>
    </header>
  );
}
