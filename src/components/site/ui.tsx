import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function SectionTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="display text-[clamp(52px,calc(var(--u)*7.2),116px)]">
      {children}
    </h2>
  );
}

/** Yellow "See details" pill shown over a tile's artwork on hover and focus. */
export function RevealPill({ label }: { label: string }) {
  return (
    <span
      aria-hidden
      className="absolute inset-0 grid place-items-center bg-blue/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-has-focus-visible:opacity-100 pointer-coarse:bg-transparent pointer-coarse:place-items-end pointer-coarse:p-3 pointer-coarse:opacity-100"
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3.5 text-ink pointer-coarse:px-4 pointer-coarse:py-3">
        <span className="display tracking-[0.015em] text-[22px] pointer-coarse:text-[18px]">{label}</span>
        <ArrowUpRight className="size-4" strokeWidth={2.5} />
      </span>
    </span>
  );
}
