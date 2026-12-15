"use client";

import { useEffect, useState } from "react";
import type { Profile } from "@/types";
import { Arrow } from "./ui";

const LINKS = [
  { id: "stack", label: "Stack" },
  { id: "impact", label: "Before·After" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "learning", label: "Learning" },
];

export function SiteHeader({ profile }: { profile: Profile }) {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // A section counts as current while it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? null : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of LINKS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`gutter sticky top-0 z-40 flex h-[var(--header)] items-center justify-between gap-6 border-b-2 bg-cream transition-colors ${
        scrolled ? "border-ink" : "border-transparent"
      }`}
    >
      <a href="#top" aria-label={`${profile.name}, back to top`} className="display text-[26px] tracking-[-0.01em]">
        Hussain<sup className="ml-0.5 text-[13px]">✳</sup>
      </a>

      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex gap-2">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className="pill border-transparent px-3.5 py-1.5 text-[12px] opacity-60 underline-offset-4 hover:underline hover:opacity-100 aria-[current]:border-ink aria-[current]:bg-lime aria-[current]:no-underline aria-[current]:opacity-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a href="#contact" className="pill lift bg-lime px-5 py-2.5 text-[13px] md:px-6">
        Say hello
        <Arrow className="w-5" />
      </a>
    </header>
  );
}
