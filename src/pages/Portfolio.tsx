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
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;
  const categories = ["All", ...Array.from(new Set(portfolio.map((item) => item.category)))];
  
  const filteredPortfolio = selectedCategory === "All"
    ? portfolio
    : portfolio.filter((project) => project.category === selectedCategory);
  const totalPages = Math.max(1, Math.ceil(filteredPortfolio.length / projectsPerPage));
  const paginatedPortfolio = filteredPortfolio.slice((currentPage - 1) * projectsPerPage, currentPage * projectsPerPage);

  function selectCategory(category: string) {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  return (
    <>
      <Section className="bg-soft-white texture-grid">
        <SectionHeader eyebrow="Portfolio" title="Demo projects for the businesses we help most" description="Use these examples as starting points for your own website direction." />
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => selectCategory(category)}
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
      <Section wide>
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
          {paginatedPortfolio.map((project) => <PortfolioCard key={project.title} project={project} variant="gallery" />)}
        </div>
        {totalPages > 1 ? (
          <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-line pt-8 sm:flex-row">
            <p className="text-sm font-bold text-muted">
              Page {currentPage} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                className="rounded-full border border-line bg-panel px-5 py-2 text-sm font-black text-ink transition hover:border-violet hover:text-violet disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={clsx(
                    "h-10 w-10 rounded-full border text-sm font-black transition",
                    currentPage === page
                      ? "border-violet bg-violet text-soft-white"
                      : "border-line bg-panel text-ink hover:border-violet hover:text-violet",
                  )}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                disabled={currentPage === totalPages}
                className="rounded-full border border-line bg-panel px-5 py-2 text-sm font-black text-ink transition hover:border-violet hover:text-violet disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink"
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </Section>
      <Section className="bg-panel">
        <CtaBanner title="Seen a style that fits your business?" text="Send the project type you like and we will shape it into a website plan for your own brand." />
      </Section>
    </>
  );
}
