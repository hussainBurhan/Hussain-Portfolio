import type { Stat } from "@/types";
import { CountUp } from "./CountUp";

/** Split "15+" into 15 and "+", so only the number counts up. */
function parse(value: string) {
  const [, number = "0", suffix = ""] = value.match(/^([\d.]+)(.*)$/) ?? [];
  return { number: Number(number), suffix };
}

export function Impact({ stats, certifications }: { stats: Stat[]; certifications: number }) {
  const rows = [
    ...stats.map((s) => ({ label: s.label, value: s.value })),
    { label: "Uptime on client sites", value: "99.9%" },
    { label: "Certifications earned", value: String(certifications) },
  ];

  return (
    <section id="impact" aria-labelledby="impact-title" className="gutter border-y-2 border-ink bg-beige py-24 md:py-28">
      <h2 id="impact-title" className="display flex items-center justify-between gap-[3vw] text-[clamp(40px,12.5vw,190px)] leading-[0.95]">
        Before
        <span
          aria-label="and"
          className="breathe grid size-[0.78em] shrink-0 place-items-center rounded-full border-[0.045em]"
        >
          <span className="text-[0.42em]">&amp;</span>
        </span>
        After
      </h2>
      <p className="note mt-6 text-muted">{"// "}Fiserv AI Estimation Portal, built at Futurenostics</p>

      <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-7">
        {[
          {
            label: "Before: scattered sources, written by hand",
            text: "Estimates and scope documents pieced together manually from XML schemas, files and past work.",
            tone: "bg-olive text-cream",
            from: "left",
          },
          {
            label: "After: RAG assistants draft them",
            text: "Estimates 70% faster. Scope documents 65% faster. Behind role-based access, within financial data rules.",
            tone: "bg-lime text-ink",
            from: "right",
          },
        ].map((card) => (
          <figure
            key={card.label}
            data-reveal={card.from}
            className={`reveal flex min-h-[300px] flex-col justify-between gap-10 rounded-[20px] border-2 border-ink p-6 md:min-h-[380px] md:p-9 ${card.tone}`}
          >
            <p className="display text-[clamp(28px,2.8vw,42px)] leading-[1.05] tracking-[-0.005em]">{card.text}</p>
            <figcaption className="pill self-stretch bg-cream px-4 py-2 text-[11px] font-normal tracking-[0.05em] text-ink">
              {card.label}
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="note mt-20 text-muted">{"// "}across four years and four companies</p>
      <dl className="dashed mt-5 border-t-2">
        {rows.map(({ label, value }) => {
          const { number, suffix } = parse(value);
          return (
            <div key={label} className="dashed reveal flex items-center justify-between gap-6 border-b-2 px-2 py-6 hover:bg-gold md:px-4 md:py-7">
              <dt className="note max-w-[14em] font-bold">{label}</dt>
              <dd className="display flex min-w-[46%] items-end justify-end gap-1 border-2 border-ink bg-lime px-[0.18em] py-[0.05em] text-[clamp(56px,8vw,116px)] tracking-[-0.02em] md:min-w-[280px]">
                <CountUp value={number} />
                {suffix && <span className="pb-[0.12em] text-[0.3em] tracking-normal">{suffix}</span>}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
