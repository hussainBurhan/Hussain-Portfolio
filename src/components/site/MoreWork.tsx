import type { Project } from "@/types";
import { projectDetail } from "@/lib/details";
import { DetailButton } from "./DetailButton";
import { Arrow, SectionHead } from "./ui";

export function MoreWork({ projects }: { projects: Project[] }) {
  return (
    <section aria-labelledby="more-title" className="gutter pb-24 md:pb-28">
      <SectionHead id="more-title" index="03" title="More work" note={`// ${projects.length} more · open any for details`} />

      <ol>
        {projects.map((p, i) => (
          <li
            key={p.slug}
            className="dashed reveal group relative grid grid-cols-[2.6em_1fr_auto] items-center gap-x-4 gap-y-1 border-b-2 py-5 hover:bg-beige md:grid-cols-[3.5em_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.9fr)_auto] md:gap-x-8 md:py-6"
          >
            <span aria-hidden className="note text-muted md:pl-2">
              {String(i + 1).padStart(2, "0")}
            </span>
            <DetailButton
              title={p.name}
              detail={projectDetail(p)}
              className="display text-[clamp(24px,2.2vw,32px)] tracking-[-0.005em]"
            />
            <p className="col-start-2 text-[13px] text-muted md:col-start-auto">
              {p.client} · {p.role}
            </p>
            <p className="note col-start-2 font-bold md:col-start-auto">{p.tag}</p>
            <span
              aria-hidden
              className="col-start-3 row-span-3 row-start-1 grid size-10 place-items-center rounded-full border-2 border-ink transition-[background-color,rotate] duration-250 group-hover:-rotate-45 group-hover:bg-lime md:col-start-auto md:row-span-1 md:row-start-auto md:mr-2"
            >
              <Arrow className="w-5" />
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
