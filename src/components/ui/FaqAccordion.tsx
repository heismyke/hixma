"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { clsx } from "clsx";

export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-line rounded-lg border border-line bg-panel shadow-soft">
      {items.map((item, index) => (
        <button
          key={item.question}
          className="w-full px-6 py-6 text-left"
          type="button"
          onClick={() => setOpen(open === index ? -1 : index)}
          aria-expanded={open === index}
        >
          <span className="flex items-center justify-between gap-6">
            <span className="text-lg font-black text-ink">{item.question}</span>
            <Plus aria-hidden className={clsx("h-5 w-5 shrink-0 text-violet transition", open === index && "rotate-45")} />
          </span>
          {open === index ? <span className="mt-4 block max-w-3xl leading-7 text-muted">{item.answer}</span> : null}
        </button>
      ))}
    </div>
  );
}
