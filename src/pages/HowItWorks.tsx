import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Section, SectionHeader } from "@/components/ui/Section";
import { processSteps } from "@/data/site";
import { usePageTitle } from "./usePageTitle";

export function HowItWorks() {
  usePageTitle("How It Works | Hixma Studio", "A simple website process: choose a package, send details, review, launch, and maintain.");

  return (
    <>
      <Section className="bg-soft-white texture-grid">
        <SectionHeader eyebrow="Process" title="A simple path from idea to launched website" description="No complicated discovery maze. We collect what matters, build the first version, review changes, and launch." />
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button href="/pricing">Choose a Package</Button>
          <Button href="/contact" variant="secondary">Request Guidance</Button>
        </div>
      </Section>
      <Section>
        <div className="relative grid gap-6">
          {processSteps.map((step, index) => (
            <article key={step.title} className="grid gap-6 rounded-lg border border-line bg-panel p-7 shadow-soft md:grid-cols-[160px_1fr]">
              <div>
                <p className="display-tight text-6xl text-violet">{String(index + 1).padStart(2, "0")}</p>
              </div>
              <div>
                <h2 className="text-2xl font-black">{step.title}</h2>
                <p className="mt-3 max-w-3xl text-lg leading-8 text-muted">{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-panel">
        <CtaBanner title="Ready to move from planning to launch?" />
      </Section>
    </>
  );
}
