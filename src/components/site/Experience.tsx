import type { CSSProperties } from "react";
import type { Job } from "@/types";
import { SectionHead } from "./ui";

export function Experience({ jobs }: { jobs: Job[] }) {
  // data.json lists the newest job first; the steps read oldest to newest.
  const steps = [...jobs].reverse();

  return (
    <section id="experience" aria-labelledby="experience-title" className="gutter pb-24 md:pb-28">
      <SectionHead id="experience-title" index="04" title="How I got here" note={`// ${steps.length} companies, oldest first`} />

      <ol className="relative mt-14 grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <span aria-hidden className="dashed absolute inset-x-[12%] top-[85px] hidden border-t-2 lg:block" />
        {steps.map((job, i) => (
          <li key={job.company} style={{ "--delay": `${i * 0.1}s` } as CSSProperties} className="reveal group relative text-center">
            <span
              aria-hidden
              className="display mx-auto grid size-[150px] place-items-center rounded-full border-8 border-ink bg-cream text-[56px] transition-[background-color,rotate,scale] duration-250 group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-lime md:size-[170px] md:text-[64px]"
            >
              0{i + 1}
            </span>
            <h3 className="display mt-7 text-[24px] tracking-normal">{job.company}</h3>
            <p className="mt-2 text-[13px] font-bold uppercase tracking-[0.05em]">{job.role}</p>
            <p className="note mt-1 text-muted">
              {job.start} – {job.end} · {job.location}
            </p>
            <p className="mx-auto mt-4 max-w-[30ch] text-[13px] leading-[1.6]">{job.summary}</p>
            {job.progression && (
              <p className="mx-auto mt-3 max-w-[30ch] text-[12px] leading-[1.6] text-muted">
                {job.progression.join(" → ")}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
