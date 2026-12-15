import { SectionHead, Tag } from "./ui";

/** A line on each group of `skills` in data.json, in data.json's order. */
const ABOUT: Record<string, string> = {
  "AI & ML":
    "RAG, multi-agent systems, forecasting and computer vision, with explainability built in rather than bolted on.",
  Backend: "FastAPI and Node.js services, async jobs on Celery and Redis, gRPC where latency matters.",
  Frontend: "React and Angular dashboards, and Flutter apps, wired to the APIs behind them.",
  "Data & Cloud": "From PostgreSQL and PostGIS to BigQuery, deployed on AWS with Docker and CI/CD.",
  Automation: "n8n workflows, Playwright scrapers and lead pipelines that run without anyone watching.",
};

export function Stack({ skills }: { skills: Record<string, string[]> }) {
  return (
    <section id="stack" aria-labelledby="stack-title" className="gutter py-24 md:py-28">
      <SectionHead id="stack-title" index="01" title="What I work with" note="// languages & tools" />

      <ol>
        {Object.entries(skills).map(([group, tools], i) => (
          <li
            key={group}
            className="dashed reveal grid gap-x-8 gap-y-5 border-b-2 px-2 py-9 hover:bg-lime md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:px-4 md:py-11"
          >
            <div className="flex gap-5 md:gap-10">
              <span aria-hidden className="display w-[1.4em] shrink-0 pt-1 text-[clamp(28px,3vw,44px)] text-faint">
                0{i + 1}
              </span>
              <div>
                <h3 className="display text-[clamp(36px,3.9vw,56px)] tracking-[-0.01em]">{group}</h3>
                {ABOUT[group] && <p className="mt-3 max-w-[32em]">{ABOUT[group]}</p>}
              </div>
            </div>
            <ul className="flex flex-wrap gap-2 md:justify-end">
              {tools.map((tool) => (
                <li key={tool}>
                  <Tag>{tool}</Tag>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
