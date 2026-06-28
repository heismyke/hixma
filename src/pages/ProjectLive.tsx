import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/site";
import { usePageTitle } from "./usePageTitle";

export function ProjectLive() {
  const { slug } = useParams();
  const project = portfolio.find((item) => item.slug === slug);

  usePageTitle(project ? `${project.title} Website | Hixma Studio` : "Project Website | Hixma Studio");

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const externalUrl = project.siteUrl.startsWith("http") ? project.siteUrl : `https://${project.siteUrl}`;

  return (
    <div className="min-h-screen bg-black px-5 py-8 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-black uppercase text-muted transition hover:text-violet">
            <ArrowLeft aria-hidden className="h-4 w-4" />
            Portfolio
          </Link>
          <a
            href={externalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-line bg-panel px-5 text-sm font-bold text-ink transition hover:border-violet hover:text-violet"
          >
            {project.siteUrl}
            <ArrowUpRight aria-hidden className="h-4 w-4" />
          </a>
        </div>

        <section className="relative overflow-hidden rounded-lg border border-line bg-soft-white shadow-lift">
          {project.previewDesktop ? (
            <div className="relative min-h-[72vh] overflow-hidden bg-soft-white px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
              <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-center">
                <div className="w-full max-w-5xl overflow-hidden rounded-md border border-line bg-soft-white shadow-soft">
                  <img
                    src={project.previewDesktop}
                    alt={`${project.title} desktop website preview`}
                    className="h-[64vh] min-h-[500px] w-full object-cover object-top"
                  />
                </div>

                {project.previewMobile ? (
                  <div className="w-full max-w-[260px] overflow-hidden rounded-md border border-line bg-soft-white shadow-lift lg:mt-24 lg:-ml-20 xl:-ml-24">
                    <img
                      src={project.previewMobile}
                      alt={`${project.title} mobile website preview`}
                      className="h-[54vh] min-h-[430px] w-full object-cover object-top"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.image}`} />
              <div className="absolute inset-0 bg-black/30" />

              <div className="relative min-h-[70vh] p-6 sm:p-8 lg:p-12">
                <header className="flex items-start justify-between gap-6">
                  <p className="max-w-lg text-base font-medium leading-7 text-ink sm:text-lg">
                    {project.summary}
                  </p>
                  <nav className="hidden gap-5 text-sm font-black text-ink/80 sm:flex">
                    <span>Work</span>
                    <span>About</span>
                    <span>Contact</span>
                  </nav>
                </header>

                <div className="flex min-h-[46vh] items-center">
                  <h1 className="display-tight max-w-none text-[clamp(5rem,18vw,15rem)] font-black leading-[0.8] tracking-normal text-ink/90">
                    {project.title}
                  </h1>
                </div>

                <div className="flex flex-col gap-4 border-t border-ink/20 pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-black uppercase tracking-wide text-violet">{project.category}</p>
                    <p className="mt-2 max-w-2xl text-lg leading-8 text-ink/80">{project.description}</p>
                  </div>
                  <p className="text-sm font-black uppercase tracking-wide text-ink/70">{project.siteUrl}</p>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
