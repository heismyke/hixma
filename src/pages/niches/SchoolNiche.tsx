import { Calendar, GraduationCap, Info, Star, ClipboardList, ShieldCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { usePageTitle } from "../usePageTitle";

const schoolFaqs = [
  {
    question: "Can parents download admissions forms and term schedules directly?",
    answer: "Yes. We set up dedicated resource blocks where parents can download PDF forms, terms sheets, calendars, and student manuals directly to their device with a single click.",
  },
  {
    question: "Is there a portal link or integration for grading systems?",
    answer: "Yes. If you use a third-party management system (like Google Workspace, Blackboard, or local portals), we place highly visible, secure quick-links in the header or parent page for quick access.",
  },
  {
    question: "How do you handle admissions and student registration forms?",
    answer: "We build structured student registration inquiry forms that collect child's name, age, class interest, parent's contact info, and custom notes. Submissions are instantly sent to your school's official email address.",
  },
  {
    question: "Is it easy for parents to view academic term events on their phone?",
    answer: "Absolutely. Everything is built with mobile-first responsiveness, ensuring that parents checking calendars, notices, or term fees during their commute have a perfect viewing experience.",
  },
];

export function SchoolNiche() {
  usePageTitle("School Website Design | Hixma Studio", "Professional website templates for schools, daycares, and academies with programs directories and parent inquiry forms.");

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
              Build trust with parents using a professional school website
            </h1>
            <p className="mt-7 text-lg leading-8 text-muted">
              Give parents clear answers about admissions, programs, term dates, and fees. A clean, mobile-ready hub for announcements, prospectus downloads, and registrations.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact?niche=school">Request School Demo</Button>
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
              <ClipboardList className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-ink">Admissions Quick Hub</h3>
              <p className="mt-2 text-sm leading-6 text-muted">A dedicated space outlining registration fees, age requirements, checklists, and entry processes.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-soft-white text-violet">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-ink">Event Announcements</h3>
              <p className="mt-2 text-sm leading-6 text-muted">A simple noticeboard structure for term dates, exam schedules, and holiday announcements.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-soft-white text-violet">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-ink">Trust & Credentials</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Prominently feature licenses, school history, teacher qualifications, and core educational values.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Features Detail */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display-tight text-5xl">Features built for educational trust:</h2>
            <p className="mt-6 text-lg text-muted">
              We structure your school's information so parents can browse details easily, reducing repetitive phone calls to your administrative office.
            </p>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <GraduationCap className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Program Catalog</h4>
                  <p className="text-muted mt-1">Detailed directory of learning stages (e.g. Preschool, Primary, Secondary) with curriculum focuses and schedules.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Admissions Lead Capture</h4>
                  <p className="text-muted mt-1">A polished parents inquiry form capturing child details, class entry years, and direct contact emails.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Info className="h-6 w-6 text-violet shrink-0" />
                <div>
                  <h4 className="font-bold text-ink">Downloads & Forms Center</h4>
                  <p className="text-muted mt-1">Fast-download buttons for school fees PDF schedules, registration sheets, and school guidelines.</p>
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
              <h3 className="mt-3 text-3xl font-black text-ink">School Growth Pack</h3>
              <p className="mt-2 text-muted text-sm">Perfect for private schools, nurseries, academies, and private tutoring companies.</p>
            </div>
            <div className="py-6 space-y-4">
              <p className="text-5xl font-black text-ink">$599</p>
              <div className="space-y-3">
                <p className="flex items-center gap-3 text-sm text-muted">✓ Up to 8 responsive pages (Home, Admissions, Classes, Contact)</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Curriculum structure directory</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Structured parents registration inquiry form</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ Downloadable PDF forms & brochures library</p>
                <p className="flex items-center gap-3 text-sm text-muted">✓ FAQ and notices sections</p>
              </div>
            </div>
            <Button href="/contact?package=school-growth" className="w-full mt-2">Get Started</Button>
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
            "We wanted a website that clearly answered fee structures and requirements before parents visited. Hixma designed a clean Admissions page where parents can download PDF forms directly. It has reduced office walk-ins for basic queries by 40%!"
          </p>
          <div className="mt-6">
            <p className="font-black text-ink text-lg">Tara Williams</p>
            <p className="text-sm text-muted">Administrator of Greenfield Academy</p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeader title="Frequently asked questions about school sites" centered />
        <FaqAccordion items={schoolFaqs} />
      </Section>

      {/* CTA */}
      <Section>
        <CtaBanner title="Ready to launch a clean, informative website for your school?" text="Tell us about your educational programs, fees structure, and admission criteria. We'll set up your professional school site in 10-15 business days." />
      </Section>
    </>
  );
}
