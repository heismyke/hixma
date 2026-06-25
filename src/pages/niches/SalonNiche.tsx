import { CalendarCheck, Image, MapPin, Sparkles, Star, Smartphone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { usePageTitle } from "../usePageTitle";

const salonFaqs = [
  {
    question: "Can it integrate with my existing booking system (Fresha, Acuity, etc.)?",
    answer: "Yes, absolutely. We can embed your booking calendar link directly into the main CTAs so customers can schedule appointments without leaving your digital ecosystem.",
  },
  {
    question: "How do we showcase before-and-after photos?",
    answer: "We include a high-quality visual gallery section designed to load quickly on mobile. We can pull directly from your Instagram feed or set up a static masonry gallery.",
  },
  {
    question: "Can I easily update prices and services myself?",
    answer: "Yes. Every site is built with a simple layout or custom dashboard that allows you to swap out services, edit rates, and update hours in under 5 minutes.",
  },
  {
    question: "Will it help me get found on Google Maps?",
    answer: "Yes. We set up local SEO essentials including structured data, location coordinates, schema tags, and a direct Google Business Profile link setup to make it easy for local clients to find you.",
  },
];

export function SalonNiche() {
  usePageTitle("Salon Website Design | Hixma Studio", "Affordable website templates for salons, spas, and beauty brands with booking integration and WhatsApp CTA.");

  return (
    <>
      {/* Hero Section */}
      <section className="texture-grid bg-soft-white px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex rounded-full border border-line bg-panel/70 px-4 py-2 text-sm font-extrabold uppercase text-violet">
              Industry Specific Templates
            </span>
            <h1 className="display-tight text-6xl text-ink sm:text-7xl lg:text-8xl">
              Get more salon bookings with a website that looks as premium as your services
            </h1>
            <p className="mt-7 text-lg leading-8 text-muted">
              Stop relying only on Instagram. Get a clean, fast-loading website with integrated booking links, price menus, high-quality portfolios, and location maps.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact?niche=salon">Request Salon Demo</Button>
              <Button href="/pricing" variant="secondary">View Website Packages</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <Section className="bg-panel border-y border-line">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-soft-white text-violet">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-ink">Mobile-First Menu</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Clients check prices on the go. Your menu will adjust beautifully to any phone screen.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-soft-white text-violet">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-ink">Booking Integration</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Direct links to Fresha, Acuity, or booking platforms. Fewer phone calls, more appointments.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-soft-white text-violet">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-ink">WhatsApp Call Out</h3>
              <p className="mt-2 text-sm leading-6 text-muted">A sticky WhatsApp button so prospective clients can message your front desk instantly.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Features Overview */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display-tight text-5xl">Essential sections we build for salons:</h2>
            <p className="mt-6 text-lg text-muted">
              We design every page to eliminate friction. Your website will answer client questions automatically so your staff can focus on the floor.
            </p>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <Sparkles className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Visual Service Lists</h4>
                  <p className="text-muted mt-1">Clean pricing menus organized by category (e.g. hair, nails, treatments) with brief descriptions.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Image className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Before & After Showcase</h4>
                  <p className="text-muted mt-1">A portfolio section proving your results and craftsmanship that builds instant trust.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Location & Parking Info</h4>
                  <p className="text-muted mt-1">An interactive map, public transit directions, and parking guides so clients show up on time.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex flex-col justify-center rounded-lg border border-line bg-panel p-6 shadow-lift sm:p-8">
            <div className="border-b border-line pb-5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-violet animate-pulse" />
                <span className="text-xs font-black tracking-widest text-violet uppercase">Recommended Setup</span>
              </div>
              <h3 className="mt-3 text-3xl font-black text-ink">Salon Starter Pack</h3>
              <p className="mt-2 text-muted text-sm">Perfect for salons needing a professional online menu and booking links.</p>
            </div>
            <div className="py-6 space-y-4">
              <p className="text-5xl font-black text-ink">$299</p>
              <div className="space-y-3">
                <p className="flex items-center gap-3 text-sm text-muted">✓ Responsive Service & Price Menu</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ "Book Now" Button to Fresha/Acuity</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Instagram integration / photo gallery</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Google Maps & Opening Hours block</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Domain mapping and launch setup</p>
              </div>
            </div>
            <Button href="/contact?package=salon-starter" className="w-full mt-2">Get Started</Button>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-panel">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center gap-1 text-violet mb-6">
            {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
          </div>
          <p className="text-2xl leading-10 text-ink italic">
            "Before Hixma built our site, we lost hours every week answering DMs about prices and availability. Now, clients click 'Book Now' from Google Maps, and our booking system handles the rest. Our weekend calendar is completely full!"
          </p>
          <div className="mt-6">
            <p className="font-black text-ink text-lg">Amina Bello</p>
            <p className="text-sm text-muted">Owner of LuxeGlow Salon</p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeader title="Frequently asked questions about salon sites" centered />
        <FaqAccordion items={salonFaqs} />
      </Section>

      {/* CTA */}
      <Section>
        <CtaBanner title="Ready to upgrade your salon's digital front door?" text="We'll help you organize your price lists, configure booking buttons, and get your salon online in 5-10 days." />
      </Section>
    </>
  );
}
