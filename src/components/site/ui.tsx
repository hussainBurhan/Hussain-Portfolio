import type { ReactNode } from "react";

/** The template's long arrow. */
export function Arrow({ className = "w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d="M18 8l4 4-4 4M2 12h20" />
    </svg>
  );
}

/** Numbered section heading with a note on the right and a dashed rule beneath. */
export function SectionHead({
  id,
  index,
  title,
  note,
}: {
  id: string;
  index: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="dashed flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-2 pb-6">
      <h2 id={id} className="flex items-end gap-4 md:gap-6">
        <span className="pb-[0.5em] text-[13px] font-bold">({index})</span>
        <span className="display text-[clamp(42px,5.5vw,80px)]">{title}</span>
      </h2>
      {note && <p className="note text-muted">{note}</p>}
    </div>
  );
}

export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`pill tag px-4 py-2 text-[12px] tracking-[0.05em] ${className}`}>{children}</span>;
}
