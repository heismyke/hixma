import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  siteUrl: string;
  previewCard?: string;
  previewDesktop?: string;
};

type PortfolioCardProps = {
  project: Project;
  variant?: "card" | "gallery";
};

export function PortfolioCard({ project, variant = "card" }: PortfolioCardProps) {
  const liveHref = `/work/${project.slug}/live`;
  const previewImage = project.previewCard ?? project.previewDesktop;

  if (variant === "gallery") {
    return (
      <article className="group">
        <div className={`relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-gradient-to-br ${project.image}`}>
          <Link to={liveHref} aria-label={`Open ${project.title} website preview`} className="absolute inset-0 z-10" />
          {previewImage ? (
            <img
              src={previewImage}
              alt={`${project.title} website preview`}
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-5 rounded border border-line bg-panel/70 p-4 shadow-soft backdrop-blur">
              <div className="h-4 w-20 rounded bg-line" />
              <div className="mt-6 h-7 w-36 rounded bg-line" />
              <div className="mt-4 grid grid-cols-3 gap-2">
                <span className="h-12 rounded bg-panel-soft" />
                <span className="h-12 rounded bg-panel-soft" />
                <span className="h-12 rounded bg-panel-soft" />
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/15" />
        </div>

        <div className="mt-4">
          <p className="text-xs font-black uppercase tracking-wide text-violet">{project.category}</p>
          <Link to={liveHref} className="mt-1 block">
            <h3 className="text-xl font-medium tracking-normal text-ink transition group-hover:text-violet">{project.title}</h3>
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group overflow-hidden rounded-lg border border-line bg-panel shadow-soft transition duration-300 hover:-translate-y-1 hover:border-violet/50">
      <div className={`relative h-56 bg-gradient-to-br ${project.image}`}>
        <Link to={liveHref} aria-label={`Open ${project.title} website preview`} className="absolute inset-0 z-10" />
        {previewImage ? (
          <img
            src={previewImage}
            alt={`${project.title} website preview`}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-6 rounded-md border border-line bg-panel/70 p-5 shadow-soft backdrop-blur">
            <div className="h-5 w-24 rounded bg-line" />
            <div className="mt-8 h-8 w-44 rounded bg-line" />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <span className="h-16 rounded bg-panel-soft" />
              <span className="h-16 rounded bg-panel-soft" />
              <span className="h-16 rounded bg-panel-soft" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
      </div>
      <div className="p-6">
        <p className="text-xs font-extrabold uppercase tracking-wide text-violet">{project.category}</p>
        <Link to={liveHref} className="mt-3 block">
          <h3 className="text-2xl font-black text-ink transition group-hover:text-violet">{project.title}</h3>
        </Link>
        <p className="mt-3 leading-7 text-muted">{project.description}</p>
        <Link to={liveHref} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold uppercase text-ink hover:text-violet">
          View website <ArrowUpRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
