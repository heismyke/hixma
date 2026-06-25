import { Button } from "./Button";

export function CtaBanner({
  title = "Ready for a website that makes your business look credible?",
  text = "Tell us what you sell, who you serve, and when you want to launch. We will recommend the simplest package that fits.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <div className="rounded-lg border border-line bg-panel-soft px-6 py-12 text-center text-ink shadow-lift sm:px-10 lg:px-16">
      <p className="mx-auto max-w-4xl display-tight text-5xl sm:text-6xl lg:text-7xl">{title}</p>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted">{text}</p>
      <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
        <Button href="/contact">Request Quote</Button>
        <Button href="/pricing" variant="secondary">
          View Packages
        </Button>
      </div>
    </div>
  );
}
