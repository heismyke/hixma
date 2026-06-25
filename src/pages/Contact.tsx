import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";
import { usePageTitle } from "./usePageTitle";

const inputClass = "min-h-12 rounded-md border border-line bg-panel px-4 py-3 text-ink outline-none transition focus:border-violet focus:ring-4 focus:ring-violet/15";

export function Contact() {
  usePageTitle("Contact | Hixma Studio", "Request a website quote for your startup or small business.");

  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [industry, setIndustry] = useState("");
  const [type, setType] = useState("New website");
  const [budget, setBudget] = useState("$299 - $599");
  const [timeline, setTimeline] = useState("As soon as possible");
  const [message, setMessage] = useState("");

  // Parse search params for niche templates and packages
  useEffect(() => {
    const nicheParam = searchParams.get("niche");
    const packageParam = searchParams.get("package");

    if (nicheParam) {
      if (nicheParam === "salon") {
        setIndustry("Salon / Beauty");
        setType("New website");
      } else if (nicheParam === "restaurant") {
        setIndustry("Restaurant / Cafe");
        setType("New website");
      } else if (nicheParam === "school") {
        setIndustry("School / Academy");
        setType("New website");
      }
    }

    if (packageParam) {
      if (packageParam.includes("salon")) {
        setIndustry("Salon / Beauty");
        setBudget("$299 - $599");
        setType("Landing page");
      } else if (packageParam.includes("restaurant")) {
        setIndustry("Restaurant / Cafe");
        setBudget("$599 - $999");
        setType("New website");
      } else if (packageParam.includes("school")) {
        setIndustry("School / Academy");
        setBudget("$599 - $999");
        setType("New website");
      } else if (packageParam.includes("starter")) {
        setBudget("$299 - $599");
        setType("Landing page");
      }
      
      setMessage(`Inquiry regarding the ${packageParam} setup.`);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !business) {
      alert("Please fill in your name and business name.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      <Section className="bg-soft-white texture-grid">
        <SectionHeader eyebrow="Contact" title="Tell us what your business needs online" description="Share a few details and we will respond with the best package, timeline, and next step." />
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="space-y-5">
            <div className="rounded-lg border border-line bg-panel-soft p-7 text-ink shadow-lift">
              <MessageCircle className="h-8 w-8 text-violet" />
              <h2 className="mt-5 text-2xl font-black">Prefer WhatsApp?</h2>
              <p className="mt-3 leading-7 text-muted">Send a short message with your business type and launch goal.</p>
              <Button href={siteConfig.whatsapp} className="mt-6">Chat on WhatsApp</Button>
            </div>
            <div className="rounded-lg border border-line bg-panel p-7 shadow-soft">
              <p className="flex items-center gap-3 font-bold"><Mail className="h-5 w-5 text-violet" /> {siteConfig.email}</p>
              <p className="mt-4 flex items-center gap-3 font-bold"><Phone className="h-5 w-5 text-violet" /> {siteConfig.phone}</p>
            </div>
          </aside>
          
          {submitted ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-line bg-panel p-8 text-center shadow-soft min-h-[400px]">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-violet/10 text-violet">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-6 text-3xl font-black text-ink">Inquiry Submitted!</h2>
              <p className="mt-4 max-w-md leading-7 text-muted">
                Thank you, {name}! We have received your inquiry for <strong>{business}</strong>. Our team will review your project details and get back to you within 24 hours via WhatsApp or email.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-sm font-extrabold uppercase text-violet hover:text-violet-dark"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 rounded-lg border border-line bg-panel p-6 shadow-soft sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 font-bold text-sm">
                  Name
                  <input 
                    className={inputClass} 
                    name="name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name" 
                    required 
                  />
                </label>
                <label className="grid gap-2 font-bold text-sm">
                  Business name
                  <input 
                    className={inputClass} 
                    name="business" 
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="Business name" 
                    required 
                  />
                </label>
                <label className="grid gap-2 font-bold text-sm">
                  Industry
                  <input 
                    className={inputClass} 
                    name="industry" 
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="Salon, restaurant, school..." 
                  />
                </label>
                <label className="grid gap-2 font-bold text-sm">
                  Website type needed
                  <select 
                    className={inputClass} 
                    name="type"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    <option>New website</option>
                    <option>Website redesign</option>
                    <option>Landing page</option>
                    <option>Ecommerce/custom</option>
                  </select>
                </label>
                <label className="grid gap-2 font-bold text-sm">
                  Budget range
                  <select 
                    className={inputClass} 
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option>$299 - $599</option>
                    <option>$599 - $999</option>
                    <option>$999+</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label className="grid gap-2 font-bold text-sm">
                  Timeline
                  <select 
                    className={inputClass} 
                    name="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option>As soon as possible</option>
                    <option>Within 2 weeks</option>
                    <option>This month</option>
                    <option>Planning ahead</option>
                  </select>
                </label>
              </div>
              <label className="grid gap-2 font-bold text-sm">
                Message
                <textarea 
                  className={`${inputClass} min-h-36`} 
                  name="message" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your services, goals, and any pages you need." 
                />
              </label>
              <button 
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-violet px-6 py-3 text-sm font-extrabold uppercase text-soft-white shadow-lift transition hover:-translate-y-0.5 hover:bg-violet-dark" 
                type="submit"
              >
                Submit Project Inquiry
              </button>
            </form>
          )}
        </div>
      </Section>
    </>
  );
}
