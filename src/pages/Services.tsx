import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { PricingCard } from "@/components/ui/PricingCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { addOns, nichePages, packages, services } from "@/data/site";
import { usePageTitle } from "./usePageTitle";

export function Services() {
  usePageTitle("Services | Hixma Studio", "Website design, launch setup, local SEO basics, and maintenance plans for small businesses.");

  return (
    <>
      <Section className="bg-soft-white texture-grid">
        <SectionHeader
          eyebrow="Services"
          title="Done-for-you website services for businesses that need to launch fast"
          description="From first website to full redesign, we handle the structure, design, contact paths, and launch details."
        />
      </Section>
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => <FeatureCard key={service.title} icon={service.icon} title={service.title} text={service.description} />)}
        </div>
      </Section>
      <Section className="bg-panel">
        <SectionHeader title="Packages built around real business stages" centered />
        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
        </div>
      </Section>
      <Section>
        <SectionHeader title="Niche landing page templates" description="Launch faster with layouts shaped for common small-business categories." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {nichePages.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.href}
                className="group rounded-lg border border-line bg-panel p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-violet flex flex-col justify-between"
              >
                <div>
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-soft-white text-violet transition duration-300 group-hover:bg-violet group-hover:text-soft-white">
                    <Icon aria-hidden className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-black text-ink">{item.title}</h3>
                  <p className="mt-3 leading-7 text-muted">{item.text}</p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm font-extrabold uppercase text-violet">
                  View Template <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </Section>
      <Section className="bg-soft-white">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader title="Maintenance and care plans" description="Keep your website current after launch with content edits, security checks, backups, and performance reviews." />
          <div className="grid gap-4 sm:grid-cols-2">
            {addOns.map((item) => (
              <div key={item} className="flex items-center gap-4 rounded-lg border border-line bg-panel p-5 font-black shadow-soft text-ink">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet/10 text-violet">
                  <span className="h-2 w-2 rounded-full bg-violet" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section>
        <CtaBanner title="Need the right website package for your business?" text="Send your business type, current website status, and launch timeline. We will recommend the cleanest route." />
      </Section>
    </>
  );
}
