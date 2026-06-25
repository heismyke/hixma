import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={siteConfig.whatsapp}
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-line bg-panel text-violet shadow-lift transition hover:-translate-y-1 hover:bg-violet hover:text-soft-white"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle aria-hidden className="h-7 w-7" />
    </a>
  );
}
