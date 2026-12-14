import type { ReactNode } from "react";

type Tone = "white" | "blue" | "orange" | "ink" | "lime";

const toneClasses: Record<Tone, string> = {
  white: "bg-tile text-ink",
  blue: "bg-blue text-white",
  orange: "bg-orange text-white",
  ink: "bg-ink text-white",
  lime: "bg-lime text-ink",
};

export const tileBase =
  "relative flex flex-col overflow-hidden rounded-[22px] p-5 sm:rounded-tile sm:p-6";

export function Tile({
  tone = "white",
  className = "",
  children,
  id,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={`${tileBase} ${toneClasses[tone]} ${className}`}>
      {children}
    </section>
  );
}

export function Label({
  children,
  className = "text-muted",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.06em] ${className}`}>
      {children}
    </p>
  );
}
