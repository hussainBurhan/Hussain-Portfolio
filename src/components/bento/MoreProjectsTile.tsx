"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { Label, Tile } from "./Tile";
import { ProjectDialog } from "./ProjectDialog";

export function MoreProjectsTile({
  projects,
  className = "",
}: {
  projects: Project[];
  className?: string;
}) {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <Tile className={className} id="more-work">
      <div className="flex items-baseline justify-between gap-4">
        <Label>More work</Label>
        <span className="text-xs text-muted">{projects.length} projects</span>
      </div>

      <ul className="mt-4 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug} className="border-t border-line">
            <button
              type="button"
              onClick={() => setActive(p)}
              aria-haspopup="dialog"
              className="group flex w-full items-start justify-between gap-3 py-3 text-left"
            >
              <span>
                <span className="block font-semibold leading-tight group-hover:text-blue">
                  {p.name}
                </span>
                <span className="mt-0.5 block text-[13px] text-muted">{p.tag}</span>
              </span>
              <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue" />
            </button>
          </li>
        ))}
      </ul>

      <ProjectDialog project={active} onClose={() => setActive(null)} />
    </Tile>
  );
}
