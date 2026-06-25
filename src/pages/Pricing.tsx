import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PricingCard } from "@/components/ui/PricingCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { addOns, comparisonRows, faqs, packages } from "@/data/site";
import { usePageTitle } from "./usePageTitle";

export function Pricing() {
  usePageTitle("Pricing | Hixma Studio", "Transparent small business website packages with starter, growth, and premium custom options.");

  return (
    <>
      <Section className="bg-soft-white texture-grid">
        <SectionHeader centered eyebrow="Pricing" title="Choose your website growth plan" description="Transparent starter packages with room to scale when your business needs more pages, features, or support." />
        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
        </div>
      </Section>
      <Section className="bg-panel">
        <SectionHeader title="Feature comparison" centered />
        <div className="overflow-x-auto rounded-lg border border-line bg-panel shadow-soft">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-panel-soft text-ink">
              <tr>
                {["Feature", "Starter", "Growth", "Premium"].map((head) => <th key={head} className="p-5 font-black">{head}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {comparisonRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => <td key={cell} className="p-5 text-muted first:font-black first:text-ink">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section>
        <SectionHeader title="Optional add-ons" description="Add only what your business actually needs." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((addon) => (
            <div key={addon} className="flex items-center gap-4 rounded-lg border border-line bg-panel p-5 font-black shadow-soft text-ink">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet/10 text-violet">
                <span className="h-2 w-2 rounded-full bg-violet" />
              </div>
              <span>{addon}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section className="bg-panel">
        <SectionHeader title="Pricing questions" centered />
        <FaqAccordion items={faqs.slice(3, 7)} />
      </Section>
      <Section>
        <CtaBanner title="Want a quote based on your exact business?" />
      </Section>
    </>
  );
}
