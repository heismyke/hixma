import { Clock, Menu, MessageCircle, Star, Utensils, Smartphone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { usePageTitle } from "../usePageTitle";

const restaurantFaqs = [
  {
    question: "Can clients place food orders directly on the website?",
    answer: "Yes! We can configure a simple WhatsApp-based ordering path where clients pick dishes on your site and the final order is sent directly as a structured WhatsApp message to your kitchen. Alternatively, we can link to platforms like DoorDash, UberEats, or Toast.",
  },
  {
    question: "Is the digital menu easy to update when we change dishes?",
    answer: "Absolutely. We set up menus using simple data models or lightweight CMS setups so you can update prices, mark items as 'sold out', or add seasonal specials in seconds without editing code.",
  },
  {
    question: "Do you build table reservation forms?",
    answer: "Yes, we can build custom inquiry forms for table bookings or private event hosting, or embed reservation widgets from services like OpenTable or Resy.",
  },
  {
    question: "Will it show up when people search for 'restaurants near me'?",
    answer: "Yes. Local SEO structure, Google Maps Schema, schema.org/Restaurant markup, and search-friendly business hours data are baked directly into the site code so search engines index your location correctly.",
  },
];

export function RestaurantNiche() {
  usePageTitle("Restaurant Website Design | Hixma Studio", "Modern website templates for restaurants, cafes, and eateries with digital menu displays and contact/reservation CTAs.");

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
              Turn online visitors into hungry diners with a high-converting website
            </h1>
            <p className="mt-7 text-lg leading-8 text-muted">
              Your website is your restaurant's digital dining room. Showcase your best dishes, publish active hours, connect online delivery services, and manage group reservation bookings.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact?niche=restaurant">Request Restaurant Demo</Button>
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
              <h3 className="text-lg font-black text-ink">Readable Mobile Menus</h3>
              <p className="mt-2 text-sm leading-6 text-muted">No slow PDF downloads. A fully responsive web page that lets customers view your menu easily on mobile screens.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-soft-white text-violet">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-ink">Clear Open Hours & Maps</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Diners want to know if you are open right now. We make hours, address, and maps instantly visible.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-soft-white text-violet">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-ink">WhatsApp Reservation</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Connect reservation buttons directly to your staff WhatsApp line for seamless, low-friction bookings.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Features Detail */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display-tight text-5xl">Designed to drive foot traffic:</h2>
            <p className="mt-6 text-lg text-muted">
              We focus on the essential details that diners look for. We design for clarity, speed, and conversion.
            </p>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <Menu className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Interactive Digital Menu</h4>
                  <p className="text-muted mt-1">Organized sections (Appetizers, Mains, Drinks) with descriptions, dietary labels (e.g. Vegan, Gluten-Free), and price listings.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Utensils className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Delivery Integrations</h4>
                  <p className="text-muted mt-1">Links to UberEats, Grubhub, DoorDash, or a custom WhatsApp order form to streamline delivery revenue streams.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Catering & Event Inquiries</h4>
                  <p className="text-muted mt-1">Lead generation forms for corporate events, parties, or large group reservations.</p>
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
              <h3 className="mt-3 text-3xl font-black text-ink">Restaurant Package</h3>
              <p className="mt-2 text-muted text-sm">Perfect for local restaurants, bistros, and cafes seeking professional presence.</p>
            </div>
            <div className="py-6 space-y-4">
              <p className="text-5xl font-black text-ink">$599</p>
              <div className="space-y-3">
                <p className="flex items-center gap-3 text-sm text-muted">✓ Up to 5 layout pages (Home, Menu, About, Contact)</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Responsive Mobile Digital Menu</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Google Maps, hours, and direction setup</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Reservation form or booking widgets embed</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ WhatsApp contact & catering inquiry form</p>
              </div>
            </div>
            <Button href="/contact?package=restaurant-pack" className="w-full mt-2">Get Started</Button>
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
            "Before getting a custom digital menu page, customers kept complaining they couldn't load our PDF menu on their phones. Hixma designed a mobile-first menu page that loads in milliseconds. Our online catering requests have doubled!"
          </p>
          <div className="mt-6">
            <p className="font-black text-ink text-lg">Daniel Okoro</p>
            <p className="text-sm text-muted">Founder of Pepper & Plate</p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeader title="Frequently asked questions about restaurant sites" centered />
        <FaqAccordion items={restaurantFaqs} />
      </Section>

      {/* CTA */}
      <Section>
        <CtaBanner title="Ready to launch a clean digital menu for your diner?" text="Tell us about your dishes, opening hours, and location. We will set up your professional restaurant website in 5-10 business days." />
      </Section>
    </>
  );
}
