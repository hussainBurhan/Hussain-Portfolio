import type { Job } from "@/types";
import { JobArt } from "@/components/art/scenes";
import { SectionTitle } from "./ui";

export function Experience({ jobs }: { jobs: Job[] }) {
  // data.json lists the newest job first; the steps read oldest to newest.
  const steps = [...jobs].reverse();

  return (
    <section id="experience" aria-labelledby="experience-title" className="section-gap scroll-mt-10">
      <SectionTitle id="experience-title">My work experience</SectionTitle>

      <ol className="mt-10 grid gap-x-[2.3%] gap-y-12 sm:grid-cols-2 md:mt-[calc(var(--u)*4.6)] md:grid-cols-4">
        {steps.map((job, i) => (
          <li
            key={job.company}
            className={i % 2 ? "sm:max-md:mt-14 md:mt-[calc(var(--u)*8.3)]" : undefined}
          >
            <div className="relative aspect-[165/185] overflow-hidden max-sm:aspect-[4/3]">
              <JobArt index={i} />
            </div>
            <h3 className="display mt-6 text-[clamp(26px,calc(var(--u)*2.2),35px)] leading-[0.85]">
              {i + 1}. {job.company}
            </h3>
            <p className="copy mt-4 font-medium">
              {job.role}
              <span className="block font-normal text-body">
                {job.start} – {job.end}
                <span className="block">{job.location}</span>
              </span>
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-body">{job.summary}</p>
            {job.progression && (
              <p className="mt-3 text-[15px] leading-relaxed text-body">{job.progression.join(" → ")}</p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
