import type { LucideIcon } from "lucide-react";

export function FeatureCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="group rounded-lg border border-line bg-panel p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-line">
      <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-md border border-line bg-soft-white text-violet transition duration-300 group-hover:bg-violet group-hover:text-soft-white">
        <Icon aria-hidden className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-black text-ink">{title}</h3>
      <p className="mt-3 leading-7 text-muted">{text}</p>
    </article>
  );
}
