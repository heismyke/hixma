import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { faqs } from "@/data/site";
import { usePageTitle } from "./usePageTitle";

export function Faq() {
  usePageTitle("FAQ | Hixma Studio", "Answers about timelines, revisions, hosting, domains, maintenance, payment, and mobile responsiveness.");

  return (
    <>
      <Section className="bg-soft-white texture-grid">
        <SectionHeader centered eyebrow="FAQ" title="Clear answers before you start" description="Common questions about building and launching a small business website." />
      </Section>
      <Section>
        <FaqAccordion items={faqs} />
      </Section>
      <Section className="bg-panel">
        <CtaBanner title="Still have a question before choosing a package?" text="Send it through WhatsApp or the quote form and we will answer in plain language." />
      </Section>
    </>
  );
}
