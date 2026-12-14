import type { Project, Stat } from "@/types";
import { ProjectArt } from "@/components/art/scenes";
import { projectDetail } from "@/lib/details";
import { DetailTile } from "./DetailTile";
import { SectionTitle } from "./ui";

/** Size, crop and drop of each tile in the scattered layout. */
const SLOTS = [
  { tile: "md:w-[37.1%]", art: "aspect-square" },
  { tile: "max-md:ml-auto max-md:w-[84%] md:ml-[3%] md:mt-[16.5%] md:w-[30.9%]", art: "aspect-[206/216]" },
  { tile: "max-md:w-[84%] md:ml-[3%] md:mt-[6.6%] md:w-[26%]", art: "aspect-square" },
  { tile: "md:ml-[8.1%] md:mt-[5%] md:w-[37.1%]", art: "aspect-[247/205]" },
  { tile: "md:ml-[12.4%] md:mt-[12%] md:w-[40.1%]", art: "aspect-[267/175]" },
];

/** How many projects the scattered layout shows. */
export const WORKS_COUNT = SLOTS.length;

export function Works({ projects, stats }: { projects: Project[]; stats: Omit<Stat, "tone">[] }) {
  return (
    <section
      id="works"
      aria-labelledby="works-title"
      className="section-gap panel scroll-mt-4 bg-blue text-white"
    >
      <SectionTitle id="works-title">My recent works</SectionTitle>

      <div className="mt-10 flex flex-wrap items-start max-md:gap-y-12 md:mt-[calc(var(--u)*4.4)]">
        {projects.slice(0, WORKS_COUNT).map((p, i) => (
          <DetailTile
            key={p.slug}
            title={p.name}
            caption={p.tag}
            detail={projectDetail(p)}
            art={<ProjectArt slug={p.slug} />}
            artClassName={SLOTS[i].art}
            className={`w-full ${SLOTS[i].tile}`}
          />
        ))}
      </div>

      <div className="mt-20 md:mt-[calc(var(--u)*8)]">
        <SectionTitle>My work in numbers</SectionTitle>
        <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-[calc(var(--u)*6)] md:flex md:justify-between">
          {stats.map((s) => {
            const [, number, suffix] = s.value.match(/^([\d.]+)(.*)$/) ?? [null, s.value, ""];
            return (
              <div key={s.label} className="flex items-end gap-2 md:gap-[calc(var(--u)*1)]">
                <dt className="copy order-1 max-w-[9.5em] text-[clamp(11px,calc(var(--u)*0.95),15px)] leading-[1.35] font-medium">
                  {suffix && (
                    <span aria-hidden className="mb-1 block text-[1.9em] font-light leading-none">
                      {suffix}
                    </span>
                  )}
                  {s.label}
                </dt>
                <dd className="display text-[clamp(84px,calc(var(--u)*11),176px)]">
                  {number}
                  {suffix && <span className="sr-only">{suffix}</span>}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
