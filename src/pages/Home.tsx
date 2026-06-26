import { motion } from "framer-motion";
import { CheckCircle2, Clock, Smartphone, Users } from "lucide-react";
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

const staggerGroup = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const revealItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export function Home() {
  usePageTitle("Hixma Studio | Affordable Websites for Small Businesses");

  return (
    <>
      <section className="texture-grid relative overflow-hidden bg-soft-white px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-violet/5 blur-[130px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 16 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
          >
            <h1 className="display-tight max-w-7xl text-[clamp(4.5rem,14vw,11rem)] font-black uppercase leading-[0.82] tracking-normal text-ink">
              Hixma Studio
            </h1>

            <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex max-w-4xl flex-col gap-7 xl:flex-row xl:items-end">
                <p className="max-w-xl text-base leading-7 text-muted sm:text-lg">
                  We build websites and products that are clear, fast, and ready to use. Strategy, design, development, and launch handled by a focused studio that cares about the finished work.
                </p>

                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <Button href="/contact">Start a Project</Button>
                  <Button href="/portfolio" variant="secondary">View Work</Button>
                </div>
              </div>

              <div className="flex flex-col border-y border-line/70 text-sm font-black uppercase text-ink sm:flex-row lg:w-[390px] lg:flex-col lg:border-y-0">
                {[
                  { label: "Build window", value: "5-10 days", icon: Clock },
                  { label: "Contact flow", value: "24/7", icon: Smartphone },
                  { label: "Built for", value: "Small teams", icon: Users },
                ].map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div key={stat.label} className="flex flex-1 items-center justify-between gap-5 border-line py-5 sm:border-r sm:px-5 sm:last:border-r-0 lg:border-b lg:border-r-0 lg:px-0 lg:last:border-b-0">
                      <div className="flex items-center gap-2 text-muted">
                        <Icon className="h-4 w-4 text-violet" />
                        <span>{stat.label}</span>
                      </div>
                      <span className="text-right text-ink">{stat.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="mt-14 overflow-hidden rounded-lg border border-line bg-panel shadow-lift"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <img
              src="/pexels-jakubzerdzicki-36496927.jpg"
              alt="Developer workstation with code on a screen"
              className="h-[280px] w-full object-cover object-center sm:h-[380px] lg:h-[520px]"
            />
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
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {industries.map((industry) => (
            <motion.div key={industry} variants={revealItem} className="rounded-lg border border-line bg-panel p-6 shadow-soft">
              <CheckCircle2 className="h-6 w-6 text-violet" />
              <p className="mt-5 text-xl font-black">{industry}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Section className="bg-panel">
        <SectionHeader title="Simple services that cover the full launch" description="Everything is designed around getting found, building trust, and turning visitors into inquiries." centered />
        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={revealItem}>
              <FeatureCard icon={service.icon} title={service.title} text={service.description} />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Section>
        <ValueAccordion />
      </Section>

      <Section className="bg-soft-white">
        <SectionHeader title="How it works" description="A clear step-by-step process that keeps the project moving." centered />
        <motion.div
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {processSteps.slice(0, 6).map((step, index) => (
            <motion.article key={step.title} variants={revealItem} className="rounded-lg border border-line bg-panel p-7 shadow-soft">
              <p className="display-tight text-5xl text-violet">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 text-xl font-black">{step.title}</h3>
              <p className="mt-3 leading-7 text-muted">{step.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </Section>

      <Section>
        <SectionHeader title="Featured demo projects" description="Example website directions for real small-business niches." />
        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {portfolio.slice(0, 3).map((project) => (
            <motion.div key={project.title} variants={revealItem}>
              <PortfolioCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Section className="bg-panel">
        <SectionHeader title="Website packages" description="Clear options for different launch stages." centered />
        <motion.div
          className="grid gap-6 lg:grid-cols-3"
          variants={staggerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {packages.map((plan) => (
            <motion.div key={plan.name} variants={revealItem}>
              <PricingCard plan={plan} />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Section>
        <SectionHeader title="What business owners say" centered />
        <motion.div
          className="grid gap-6 lg:grid-cols-3"
          variants={staggerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.name} variants={revealItem}>
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </motion.div>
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
