import type { ReactNode } from "react";
import { clsx } from "clsx";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function Section({ children, className, id }: SectionProps) {
  return (
    <section id={id} className={clsx("section-fade px-5 py-20 sm:px-6 lg:px-8 lg:py-28", className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={clsx("mb-12 max-w-3xl", centered && "mx-auto text-center")}>
      {eyebrow ? <p className="mb-4 text-sm font-extrabold uppercase tracking-wide text-violet">{eyebrow}</p> : null}
      <h2 className="display-tight text-5xl text-ink sm:text-6xl lg:text-7xl">{title}</h2>
      {description ? <p className="mt-5 text-lg leading-8 text-muted">{description}</p> : null}
    </div>
  );
}
