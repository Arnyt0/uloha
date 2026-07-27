import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageChrome";

export const metadata: Metadata = {
  title: "About",
  description: "Why RateSorted exists and how the calculators are built.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <PageHero
        eyebrow="About"
        title="Built to show the working"
        description="RateSorted is a suite of freelance and contractor calculators. The point is not a prettier widget — it is arithmetic you can verify."
      />
      <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
        <p>
          Freelancers are asked to invent rates, day rates and project fees with
          incomplete information. Most online calculators hide the formula or
          treat utilisation as 100%. That produces confident nonsense.
        </p>
        <p>
          Every tool here prints the substituted formula under the result. If a
          number looks wrong, you can see which input drove it. That is also
          what trustworthy finance content needs: transparent maths, honest
          limits, and worked examples.
        </p>
        <p>
          {/* TODO: Replace with your name, background and location. */}
          <strong className="text-[var(--ink)]">TODO — operator details:</strong>{" "}
          Add who you are, relevant experience (freelance / contracting /
          accounting), and why you maintain this site. Do not invent credentials.
        </p>
        <p>
          The calculators run entirely in your browser. There is no account
          system and no server-side storage of the numbers you type.
        </p>
      </div>
    </div>
  );
}
