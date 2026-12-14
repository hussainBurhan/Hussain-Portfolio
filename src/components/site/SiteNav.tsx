"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#skills", label: "Skills" },
  { href: "#works", label: "Works" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact me" },
];

const linkType = "display tracking-[0.015em] text-[clamp(19px,calc(var(--u)*1.65),26px)]";

export function SiteNav({ name, email }: { name: string; email: string }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [first, ...rest] = name.split(" ");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-20 flex items-center justify-between gap-4">
      <a href="#home" aria-label={`${name}, home`} className="flex items-end gap-1 py-2">
        <span className="display text-[clamp(32px,calc(var(--u)*2.9),46px)]">{first}</span>
        <span className="display tracking-[0.02em] text-[clamp(14px,calc(var(--u)*1.2),19px)]">{rest.join(" ")}</span>
      </a>

      <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
        <ul className="flex gap-[calc(var(--u)*2.7)]">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`block whitespace-nowrap py-2 transition-colors hover:text-sun ${l.href === "#home" ? "text-sun" : ""}`}
              >
                <span className={`block ${linkType}`}>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <a
          href={`mailto:${email}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sun px-5 text-ink transition-colors hover:bg-white md:min-h-[clamp(44px,calc(var(--u)*4.1),64px)] md:px-[calc(var(--u)*2.1)]"
        >
          <span className={linkType}>Hire me</span>
          <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.5} />
        </a>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-full border border-white/70 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full mt-3 bg-paper p-6 text-ink shadow-xl md:hidden"
      >
        <ul>
          {LINKS.map((l) => (
            <li key={l.href} className="border-b border-card last:border-0">
              <a href={l.href} onClick={() => setOpen(false)} className="block py-4">
                <span className="display block text-[32px]">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
