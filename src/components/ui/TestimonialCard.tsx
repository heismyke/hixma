export function TestimonialCard({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <article className="rounded-lg border border-line bg-panel p-7 shadow-soft">
      <p className="text-lg leading-8 text-ink">"{quote}"</p>
      <div className="mt-8">
        <p className="font-black text-ink">{name}</p>
        <p className="mt-1 text-sm text-muted">{role}</p>
      </div>
    </article>
  );
}
