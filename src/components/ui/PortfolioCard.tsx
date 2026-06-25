import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
};

export function PortfolioCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-lg border border-line bg-panel shadow-soft transition duration-300 hover:-translate-y-1">
      <div className={`relative h-56 bg-gradient-to-br ${project.image}`}>
        <div className="absolute inset-6 rounded-md border border-line bg-panel/70 p-5 shadow-soft backdrop-blur">
          <div className="h-5 w-24 rounded bg-line" />
          <div className="mt-8 h-8 w-44 rounded bg-line" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            <span className="h-16 rounded bg-panel-soft" />
            <span className="h-16 rounded bg-panel-soft" />
            <span className="h-16 rounded bg-panel-soft" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs font-extrabold uppercase tracking-wide text-violet">{project.category}</p>
        <h3 className="mt-3 text-2xl font-black text-ink">{project.title}</h3>
        <p className="mt-3 leading-7 text-muted">{project.description}</p>
        <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold uppercase text-ink hover:text-violet">
          Request similar site <ArrowUpRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
