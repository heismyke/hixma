import { useState } from "react";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PortfolioCard } from "@/components/ui/PortfolioCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { portfolio } from "@/data/site";
import { usePageTitle } from "./usePageTitle";
import { clsx } from "clsx";

export function Portfolio() {
  usePageTitle("Portfolio | Hixma Studio", "Demo website projects for salons, restaurants, schools, real estate, clinics, and fashion brands.");
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(portfolio.map((item) => item.category)))];
  
  const filteredPortfolio = selectedCategory === "All"
    ? portfolio
    : portfolio.filter((project) => project.category === selectedCategory);

  return (
    <>
      <Section className="bg-soft-white texture-grid">
        <SectionHeader eyebrow="Portfolio" title="Demo projects for the businesses we help most" description="Use these examples as starting points for your own website direction." />
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={clsx(
                "rounded-full border px-5 py-2 text-sm font-black transition duration-300",
                selectedCategory === category
                  ? "border-violet bg-violet text-soft-white"
                  : "border-line bg-panel text-violet hover:border-violet hover:bg-panel-soft"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </Section>
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPortfolio.map((project) => <PortfolioCard key={project.title} project={project} />)}
        </div>
      </Section>
      <Section className="bg-panel">
        <CtaBanner title="Seen a style that fits your business?" text="Send the project type you like and we will shape it into a website plan for your own brand." />
      </Section>
    </>
  );
}
