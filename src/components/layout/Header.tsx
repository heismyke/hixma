"use client";

import { Link } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { navLinks, siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-soft-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2" aria-label="Hixma Studio home">
          <img src="/logo.png" alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
          <span className="text-2xl font-black tracking-tight text-ink font-display">
            hixma<span className="text-violet">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navLinks.slice(0, 7).map((link) => (
            <Link key={link.href} to={link.href} className="text-sm font-bold text-muted transition hover:text-violet">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={siteConfig.whatsapp} className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-panel text-violet transition hover:bg-violet hover:text-soft-white" aria-label="Contact on WhatsApp">
            <MessageCircle aria-hidden className="h-5 w-5" />
          </a>
          <Button href="/contact">Let's Talk</Button>
        </div>

        <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-ink lg:hidden" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-soft-white px-5 py-5 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} className="rounded-md px-3 py-3 font-bold text-ink hover:bg-soft-white" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-3">Request Quote</Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
