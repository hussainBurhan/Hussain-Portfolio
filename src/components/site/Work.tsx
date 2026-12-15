"use client";

import { useRef, useState } from "react";
import type { Project } from "@/types";
import { projectDetail } from "@/lib/details";
import { DetailButton } from "./DetailButton";
import { SectionHead } from "./ui";

const TONES = [
  "bg-lime text-ink",
  "bg-mint text-ink",
  "bg-gold text-ink",
  "bg-olive text-cream [--rule:var(--color-cream)]",
];

export function Work({ projects }: { projects: Project[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);

  const onScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const card = list.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : list.clientWidth;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 8;
    setCurrent(atEnd ? projects.length - 1 : Math.round(list.scrollLeft / step));
  };

  const goTo = (i: number) => {
    const card = listRef.current?.children[i] as HTMLElement | undefined;
    listRef.current?.scrollTo({ left: card ? card.offsetLeft - listRef.current.offsetLeft : 0 });
  };

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-28">
      <div className="gutter">
        <SectionHead id="work-title" index="02" title="Selected work" note="// scroll sideways →" />
      </div>

      {/* Vertical padding keeps the cards' hover lift and focus rings from being clipped. */}
      <ol
        ref={listRef}
        onScroll={onScroll}
        className="gutter mt-12 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-6 overflow-x-auto scroll-smooth py-3 [scrollbar-width:none]"
      >
        {projects.map((p, i) => (
          <li
            key={p.slug}
            className={`group relative flex min-h-[440px] w-[82vw] max-w-[548px] shrink-0 snap-start flex-col rounded-[20px] border-2 border-ink p-7 transition-[translate,box-shadow] duration-250 hover:-translate-y-2 hover:shadow-[6px_6px_0_var(--color-ink)] md:min-h-[468px] md:w-[38vw] md:p-9 ${TONES[i % TONES.length]}`}
          >
            <p className="note">
              №{String(i + 1).padStart(2, "0")} — {p.client}
            </p>
            <DetailButton
              title={p.name}
              detail={projectDetail(p)}
              className="display mt-10 text-[clamp(40px,4.4vw,64px)] leading-[0.95] tracking-[-0.015em]"
            />
            <p className="mb-8 mt-6 max-w-[24em] text-[14px] leading-[1.6]">{p.summary}</p>
            <p className="note mt-auto border-t-2 border-dashed border-[var(--rule,var(--color-ink))] pt-4 font-bold">
              {p.tag}
            </p>
          </li>
        ))}
      </ol>

      <div className="gutter mt-6 flex gap-1">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${p.name}`}
            aria-current={i === current || undefined}
            className="grid size-6 place-items-center"
          >
            <span className={`size-3 rounded-full border-2 border-ink ${i === current ? "bg-ink" : ""}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
