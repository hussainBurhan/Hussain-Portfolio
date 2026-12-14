"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { tileBase } from "./Tile";
import { ProjectDialog } from "./ProjectDialog";

export function ProjectTile({
  project,
  highlight = false,
  className = "",
}: {
  project: Project;
  highlight?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={`group ${tileBase} justify-between gap-5 text-left transition-transform duration-200 hover:scale-[1.012] ${
          highlight ? "bg-lime" : "bg-tile"
        } ${className}`}
      >
        <span
          aria-hidden
          className={`absolute right-5 top-5 grid size-10 place-items-center rounded-full transition-all duration-200 group-hover:-rotate-45 group-hover:bg-lime ${
            highlight ? "bg-white group-hover:bg-white" : "bg-canvas"
          }`}
        >
          <ArrowRight className="size-[18px]" />
        </span>

        <div className="pr-12">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
            {project.tag}
          </p>
          <h3 className="mt-2 text-[28px] font-extrabold leading-[1.05] tracking-[-0.02em]">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.client}</p>
        </div>

        <p className="text-sm leading-relaxed text-body">{project.summary}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span
              key={s}
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                highlight ? "bg-white/60" : "bg-canvas"
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      </button>

      <ProjectDialog project={open ? project : null} onClose={() => setOpen(false)} />
    </>
  );
}
