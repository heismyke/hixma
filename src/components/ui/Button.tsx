import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { clsx } from "clsx";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  const classes = clsx(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold uppercase transition duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-violet/20",
    {
      "bg-violet text-soft-white shadow-lift hover:bg-violet-dark": variant === "primary",
      "border border-line bg-panel/60 text-ink hover:border-violet hover:bg-panel": variant === "secondary",
      "bg-panel-soft text-ink hover:bg-violet hover:text-soft-white": variant === "dark",
      "bg-transparent text-ink hover:bg-soft-white": variant === "ghost",
    },
    className,
  );

  if (href.startsWith("http")) {
    return (
      <a className={classes} href={href}>
        {children}
        <ArrowUpRight aria-hidden className="h-4 w-4" />
      </a>
    );
  }

  return (
    <Link className={classes} to={href}>
      {children}
      <ArrowUpRight aria-hidden className="h-4 w-4" />
    </Link>
  );
}
