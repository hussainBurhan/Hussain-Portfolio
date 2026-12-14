"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { projectDetail } from "@/lib/details";
import { DetailDialog } from "./DetailDialog";
import { SectionTitle } from "./ui";

const initials = (name: string) =>
  name
    .split(/[^A-Za-z]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export function MoreProjects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const listRef = useRef<HTMLUListElement>(null);

  const updateEdge = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    setEdge({
      start: list.scrollLeft < 8,
      end: list.scrollLeft + list.clientWidth > list.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, [updateEdge]);

  // Moves by as many whole cards as fit on screen.
  const page = (direction: 1 | -1) => {
    const list = listRef.current;
    list?.scrollBy({ left: direction * list.clientWidth });
  };

  const arrow =
    "grid size-12 place-items-center rounded-full bg-sun transition-colors hover:bg-ink hover:text-white aria-disabled:bg-card aria-disabled:text-body md:size-[clamp(48px,calc(var(--u)*4.1),64px)]";

  return (
    <section id="more-projects" aria-labelledby="more-title" className="section-gap scroll-mt-10">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle id="more-title">More projects</SectionTitle>
        <div className="flex gap-2.5 md:gap-4">
          <button
            type="button"
            aria-label="Previous projects"
            aria-disabled={edge.start}
            onClick={() => page(-1)}
            className={arrow}
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="More projects"
            aria-disabled={edge.end}
            onClick={() => page(1)}
            className={arrow}
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Padding and matching negative margin keep focus rings from being clipped. */}
      <ul
        ref={listRef}
        onScroll={updateEdge}
        className="-mx-2 mt-8 flex snap-x snap-mandatory scroll-px-2 gap-4 overflow-x-auto scroll-smooth p-2 [scrollbar-width:none] md:mt-[calc(var(--u)*3.6)] md:gap-[calc(var(--u)*1.95)]"
      >
        {projects.map((p) => (
          <li
            key={p.slug}
            className="relative flex min-h-[300px] w-[86%] shrink-0 snap-start flex-col justify-between gap-10 bg-card p-6 transition-colors hover:bg-[#dcdcdc] sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-var(--u)*1.95)/2)] md:p-[calc(var(--u)*2.2)] lg:min-h-[calc(var(--u)*33)] lg:w-[calc((100%-var(--u)*3.9)/3)]"
          >
            <p className="copy text-[clamp(14px,calc(var(--u)*1.35),21px)] leading-[1.75] text-[#505050]">
              {p.summary}
            </p>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="display grid size-14 shrink-0 place-items-center rounded-full bg-blue text-[24px] text-white"
              >
                {initials(p.name)}
              </span>
              <div>
                <h3>
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    aria-haspopup="dialog"
                    className="stretched display block text-left text-[26px] leading-[0.85]"
                  >
                    {p.name}
                  </button>
                </h3>
                <p className="mt-2.5 text-xs uppercase tracking-[0.01em] text-[#505050]">
                  {p.role} · {p.client}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <DetailDialog detail={active && projectDetail(active)} onClose={() => setActive(null)} />
    </section>
  );
}
