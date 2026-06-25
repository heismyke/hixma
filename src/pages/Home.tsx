import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { PortfolioCard } from "@/components/ui/PortfolioCard";
import { PricingCard } from "@/components/ui/PricingCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { ValueAccordion } from "@/components/sections/ValueAccordion";
import { faqs, industries, packages, portfolio, processSteps, services, testimonials } from "@/data/site";
import { usePageTitle } from "./usePageTitle";

export function Home() {
  usePageTitle("Hixma Studio | Affordable Websites for Small Businesses");

  return (
    <>
      <section className="texture-grid bg-soft-white px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="mb-5 inline-flex rounded-full border border-line bg-panel/70 px-4 py-2 text-sm font-extrabold uppercase text-violet">
              Websites for startups and small businesses
            </p>
            <h1 className="display-tight text-6xl text-ink sm:text-7xl lg:text-8xl">
              Affordable websites <span className="text-muted">that make your business look</span> ready to buy from
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
              Get a clean, modern website with clear services, WhatsApp contact, quote forms, and launch support without agency stress or confusing technical talk.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact">Get a Free Quote</Button>
              <Button href="/pricing" variant="secondary">View Website Packages</Button>
            </div>
          </motion.div>

          <motion.div className="relative" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75 }}>
            {/* Glowing spheres */}
            <div className="absolute -top-10 -right-10 h-72 w-72 rounded-full bg-violet/10 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 h-72 w-72 rounded-full bg-violet/5 blur-[80px] pointer-events-none" />
            
            <div className="relative rounded-lg border border-line bg-panel p-5 shadow-lift">
              <div className="rounded-md border border-line bg-panel-soft p-6 text-ink">
                <div className="flex items-center justify-between">
                  <span className="h-3 w-24 rounded bg-line" />
                  <span className="rounded bg-violet px-3 py-2 text-xs font-black text-soft-white">LIVE</span>
                </div>
                <div className="mt-12 h-14 max-w-sm rounded bg-ink/20" />
                <div className="mt-4 h-5 max-w-md rounded bg-line" />
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((item) => <span key={item} className="h-28 rounded-md bg-soft-white" />)}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-md bg-soft-white p-5">
                  <p className="text-3xl font-black text-violet">5-10</p>
                  <p className="mt-1 text-sm font-bold text-muted">business day starter launches</p>
                </div>
                <div className="rounded-md bg-soft-white p-5">
                  <p className="text-3xl font-black text-ink">24/7</p>
                  <p className="mt-1 text-sm font-bold text-muted">WhatsApp inquiry path</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line bg-panel-soft py-6 text-ink">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap display-tight text-4xl">
          {[...industries, ...industries].map((item, index) => <span key={`${item}-${index}`}>{item} websites</span>)}
        </div>
      </div>

      <Section>
        <SectionHeader title="Who we help" description="Built for business owners who need a credible website quickly, not a long agency process." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <div key={industry} className="rounded-lg border border-line bg-panel p-6 shadow-soft">
              <CheckCircle2 className="h-6 w-6 text-violet" />
              <p className="mt-5 text-xl font-black">{industry}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-panel">
        <SectionHeader title="Simple services that cover the full launch" description="Everything is designed around getting found, building trust, and turning visitors into inquiries." centered />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => <FeatureCard key={service.title} icon={service.icon} title={service.title} text={service.description} />)}
        </div>
      </Section>

      <Section>
        <ValueAccordion />
      </Section>

      <Section className="bg-soft-white">
        <SectionHeader title="How it works" description="A clear step-by-step process that keeps the project moving." centered />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.slice(0, 6).map((step, index) => (
            <article key={step.title} className="rounded-lg border border-line bg-panel p-7 shadow-soft">
              <p className="display-tight text-5xl text-violet">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 text-xl font-black">{step.title}</h3>
              <p className="mt-3 leading-7 text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Featured demo projects" description="Example website directions for real small-business niches." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.slice(0, 3).map((project) => <PortfolioCard key={project.title} project={project} />)}
        </div>
      </Section>

      <Section className="bg-panel">
        <SectionHeader title="Website packages" description="Clear options for different launch stages." centered />
        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
        </div>
      </Section>

      <Section>
        <SectionHeader title="What business owners say" centered />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => <TestimonialCard key={testimonial.name} {...testimonial} />)}
        </div>
      </Section>

      <Section className="bg-panel">
        <SectionHeader title="Common questions" centered />
        <FaqAccordion items={faqs.slice(0, 4)} />
        <div className="mt-8 text-center">
          <Button href="/faq" variant="secondary">View All FAQs</Button>
        </div>
      </Section>

      <Section>
        <CtaBanner />
      </Section>
    </>
  );
}
