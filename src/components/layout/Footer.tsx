import { Link } from "react-router-dom";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { footerGroups, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#111111] px-5 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-panel relative overflow-hidden shrink-0">
              <span className="absolute inset-1.5 rounded-full border border-violet bg-violet/10" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-violet" />
            </div>
            <span className="text-2xl font-black tracking-tight text-white font-display">
              hixma<span className="text-violet">.</span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm leading-7 text-white/65">{siteConfig.description}</p>
          <div className="mt-7 space-y-3 text-sm text-white/70">
            <p className="flex items-center gap-3"><Phone aria-hidden className="h-4 w-4 text-violet" /> {siteConfig.phone}</p>
            <p className="flex items-center gap-3"><Mail aria-hidden className="h-4 w-4 text-violet" /> {siteConfig.email}</p>
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-black uppercase">{group.title}</h3>
              <ul className="mt-5 space-y-3 text-white/65">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link to="/contact" className="hover:text-white">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-5 border-t border-white/10 pt-7 text-sm text-white/50 sm:flex-row">
        <p>© 2026 Hixma Studio. All rights reserved.</p>
        <a href={siteConfig.whatsapp} className="inline-flex items-center gap-2 hover:text-white">
          <MessageCircle aria-hidden className="h-4 w-4" /> WhatsApp us
        </a>
      </div>
    </footer>
  );
}
