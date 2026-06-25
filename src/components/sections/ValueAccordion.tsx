import { useState } from "react";
import { clsx } from "clsx";
import { MessageCircle, Smartphone, ShieldCheck, Zap, CheckCircle2 } from "lucide-react";

type ValueItem = {
  id: string;
  title: string;
  short: string;
  description: string;
  icon: any;
};

const VALUES: ValueItem[] = [
  {
    id: "conversion",
    title: "Designed for Conversion",
    short: "WhatsApp paths & lead capture",
    description: "Every pixel is optimized to turn visitors into leads. We place sticky calls to action, simplified quote forms, and WhatsApp paths exactly where users expect them to drive inquiries.",
    icon: MessageCircle,
  },
  {
    id: "mobile",
    title: "Mobile-First Layouts",
    short: "Optimized for smartphone users",
    description: "Over 70% of local searches happen on mobile. We design and test your site primarily on phone screens first, ensuring your business looks professional, fast, and credible on the go.",
    icon: Smartphone,
  },
  {
    id: "technical",
    title: "Zero Technical Stress",
    short: "We manage setup & hosting",
    description: "We handle the complex details. From domain routing and configuring SSL security certificates to setting up email forms and cloud hosting, you don't need any coding knowledge.",
    icon: ShieldCheck,
  },
  {
    id: "speed",
    title: "Transparent Timelines",
    short: "Launched in 5-10 business days",
    description: "No endless agency delays. Your site launches in 5-10 business days after details check-in. We keep you informed at each step, from outline to final live approval.",
    icon: Zap,
  },
];

export function ValueAccordion() {
  const [activeTab, setActiveTab] = useState("conversion");

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] items-center">
      {/* Accordion side */}
      <div className="space-y-4">
        <p className="text-sm font-extrabold uppercase tracking-wide text-violet">Our Approach</p>
        <h2 className="display-tight text-5xl text-ink sm:text-6xl lg:text-7xl mb-8">
          Why small businesses choose our websites
        </h2>
        
        <div className="space-y-3">
          {VALUES.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={clsx(
                  "w-full text-left p-6 rounded-lg border transition-all duration-300",
                  isActive
                    ? "border-line bg-panel-soft shadow-soft"
                    : "border-transparent bg-transparent hover:bg-panel/40"
                )}
                type="button"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={clsx(
                      "grid h-10 w-10 place-items-center rounded-full border transition-colors duration-300",
                      isActive
                        ? "border-violet bg-violet text-soft-white"
                        : "border-line bg-panel text-muted"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3
                      className={clsx(
                        "text-xl font-black transition-colors duration-350",
                        isActive ? "text-ink" : "text-muted hover:text-ink"
                      )}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted mt-0.5">{item.short}</p>
                  </div>
                </div>
                {isActive && (
                  <p className="mt-4 text-muted leading-7 text-sm max-w-xl pl-14 animate-sectionIn">
                    {item.description}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual side */}
      <div className="relative rounded-xl border border-line bg-panel p-8 shadow-lift h-[420px] flex items-center justify-center overflow-hidden texture-grid">
        {/* Decorative glows */}
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-violet/10 blur-[60px]" />
        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-violet/5 blur-[60px]" />

        {/* Dynamic content rendering depending on activeTab */}
        <div className="w-full h-full flex items-center justify-center">
          {activeTab === "conversion" && (
            <div className="w-full max-w-sm rounded-lg border border-line bg-panel-soft p-6 shadow-soft animate-sectionIn">
              <div className="flex items-center justify-between border-b border-line pb-4 mb-4">
                <span className="h-3 w-20 rounded bg-line" />
                <span className="rounded-full bg-violet px-3 py-1 text-xs font-black text-soft-white animate-pulse">
                  LIVE VISITOR
                </span>
              </div>
              <div className="space-y-4">
                <div className="h-6 rounded bg-line/60 w-3/4" />
                <div className="h-4 rounded bg-line/40 w-5/6" />
                <div className="pt-4 space-y-3">
                  <div className="flex h-12 w-full items-center justify-between rounded-full bg-violet px-6 text-sm font-bold text-soft-white shadow-lift">
                    <span>Book Reservation</span>
                    <span>→</span>
                  </div>
                  <div className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line bg-panel px-6 text-sm font-bold text-violet">
                    <MessageCircle className="h-4 w-4 fill-current" />
                    <span>Inquire on WhatsApp</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "mobile" && (
            <div className="w-[200px] h-[340px] rounded-2xl border-4 border-line bg-panel-soft p-4 relative shadow-lift animate-sectionIn flex flex-col justify-between">
              {/* Phone speaker/camera notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-16 rounded-full bg-line" />
              
              {/* Phone contents */}
              <div className="mt-6 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="h-6 w-6 rounded-full bg-violet" />
                    <span className="h-2 w-12 rounded bg-line" />
                  </div>
                  <div className="h-16 rounded-lg bg-panel p-2 space-y-2 border border-line">
                    <span className="block h-2 w-16 bg-line rounded" />
                    <span className="block h-2 w-24 bg-line/60 rounded" />
                    <span className="block h-2 w-20 bg-line/40 rounded" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-8 rounded-full bg-violet w-full flex items-center justify-center text-[10px] font-bold text-soft-white">
                    TAP TO CALL
                  </div>
                  <div className="h-2 w-16 rounded bg-line mx-auto" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "technical" && (
            <div className="w-full max-w-sm rounded-lg border border-line bg-panel-soft p-6 shadow-soft animate-sectionIn">
              <h4 className="text-sm font-black text-ink mb-5 uppercase tracking-wider">Deployment Checklist</h4>
              <div className="space-y-4">
                {[
                  "Domain routing active",
                  "SSL security certificate verified",
                  "Contact forms and email connected",
                  "Mobile responsiveness approved",
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-violet shrink-0" />
                    <span className="text-sm text-muted">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "speed" && (
            <div className="w-full max-w-sm rounded-lg border border-line bg-panel-soft p-6 shadow-soft animate-sectionIn">
              <h4 className="text-sm font-black text-ink mb-5 uppercase tracking-wider">Project Timeline</h4>
              <div className="space-y-5 relative pl-4 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-line">
                {[
                  { day: "Days 1-3", label: "Package choice & content collection" },
                  { day: "Days 4-7", label: "Design build & revision rounds" },
                  { day: "Days 8-10", label: "Form configurations & Launch" },
                ].map((item, i) => (
                  <div key={i} className="relative flex items-start gap-4">
                    <div className="absolute -left-[14px] top-1 h-4 w-4 rounded-full border-2 border-panel-soft bg-violet" />
                    <div>
                      <p className="text-xs font-black text-violet">{item.day}</p>
                      <p className="text-sm text-ink mt-0.5">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
