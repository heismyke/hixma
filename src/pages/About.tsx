import { CtaBanner } from "@/components/ui/CtaBanner";
import { Section, SectionHeader } from "@/components/ui/Section";
import { benefits } from "@/data/site";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { usePageTitle } from "./usePageTitle";

export function About() {
  usePageTitle("About | Hixma Studio", "A website solutions studio focused on affordable, practical websites for startups and small businesses.");

  return (
    <>
      <Section className="bg-soft-white texture-grid">
        <SectionHeader eyebrow="About" title="We help small businesses get online without the agency maze" description="Hixma Studio exists for owners who need a professional website but do not want confusing packages, technical pressure, or slow timelines." />
      </Section>
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display-tight text-6xl">Our story</h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              Many startups and local businesses lose trust before a customer ever calls because their website is missing, outdated, or hard to use on mobile. We build focused, affordable websites that explain the business clearly and make inquiry easy.
            </p>
            <p className="mt-5 text-lg leading-8 text-muted">
              Our approach is simple: understand what you sell, organize it into clear pages, add conversion paths, and launch a site that feels modern without becoming complicated.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-panel-soft p-8 text-ink shadow-lift">
            <h3 className="display-tight text-5xl">Mission</h3>
            <p className="mt-6 text-lg leading-8 text-muted">
              Make professional website design accessible to small businesses that need credibility, speed, and practical support.
            </p>
          </div>
        </div>
      </Section>
      <Section className="bg-panel">
        <SectionHeader title="Our values and approach" centered />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => <FeatureCard key={benefit.title} icon={benefit.icon} title={benefit.title} text={benefit.text} />)}
        </div>
      </Section>
      <Section>
        <CtaBanner />
      </Section>
    </>
  );
}
