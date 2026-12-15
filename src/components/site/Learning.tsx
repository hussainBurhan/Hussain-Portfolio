import type { Certification, Education, Program } from "@/types";
import { SectionHead } from "./ui";

export function Learning({
  education,
  programs,
  certifications,
}: {
  education: Education[];
  programs: Program[];
  certifications: Certification[];
}) {
  return (
    <section id="learning" aria-labelledby="learning-title" className="gutter border-t-2 border-ink bg-beige py-24 md:py-28">
      <SectionHead id="learning-title" index="05" title="Always learning" note="// degree, programmes, certificates" />

      <div className="grid gap-x-16 md:grid-cols-2">
        <div className="reveal">
          <h3 className="note mt-10 font-bold">Education</h3>
          <ul className="mt-3">
            {education.map((e) => (
              <li key={e.degree} className="dashed flex items-baseline justify-between gap-6 border-b-2 py-5">
                <div>
                  <p className="display text-[clamp(26px,2.4vw,34px)] tracking-normal">{e.degree}</p>
                  <p className="mt-1.5 text-[13px] text-muted">
                    {e.institution}
                    {e.note && ` · ${e.note}`}
                  </p>
                </div>
                <p className="note shrink-0 font-bold">
                  {e.start}–{e.end}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal md:[--delay:0.1s]">
          <h3 className="note mt-10 font-bold">Programmes</h3>
          <ul className="mt-3">
            {programs.map((p) => (
              <li key={p.name} className="dashed border-b-2 py-5">
                <p className="display text-[clamp(26px,2.4vw,34px)] tracking-normal">{p.name}</p>
                <ul className="mt-3 space-y-1.5 text-[13px] leading-[1.6]">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span aria-hidden>✳</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="note mt-14 font-bold">Certifications ({certifications.length})</h3>
      <ul className="reveal mt-5 flex flex-wrap gap-2.5">
        {certifications.map((c) => (
          <li key={c.name} className="pill tag px-4 py-2.5 text-[12px] tracking-[0.03em]">
            {c.name}
            <span className="font-normal normal-case tracking-normal text-muted">{c.issuer}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
