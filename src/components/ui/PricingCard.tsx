import { Check } from "lucide-react";
import { clsx } from "clsx";
import { Button } from "./Button";

type Plan = {
  name: string;
  price: string;
  tag: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export function PricingCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={clsx(
        "flex h-full flex-col rounded-lg border p-8 shadow-soft transition duration-300 hover:-translate-y-1",
        plan.highlighted ? "border-line bg-panel-soft text-ink" : "border-line bg-panel",
      )}
    >
      <p className={clsx("text-sm font-extrabold uppercase", plan.highlighted ? "text-violet" : "text-violet")}>{plan.tag}</p>
      <h3 className="mt-4 text-2xl font-black">{plan.name}</h3>
      <p className="display-tight mt-7 text-6xl">{plan.price}</p>
      <p className="mt-5 leading-7 text-muted">{plan.description}</p>
      <div className="my-8 h-px bg-line" />
      <ul className="space-y-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 leading-6">
            <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-violet" />
            <span className="text-muted">{feature}</span>
          </li>
        ))}
      </ul>
      <Button href="/contact" variant={plan.highlighted ? "primary" : "dark"} className="mt-10 w-full">
        {plan.cta}
      </Button>
    </article>
  );
}
