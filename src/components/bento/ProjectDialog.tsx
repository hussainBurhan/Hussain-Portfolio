"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "@/types";

export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // Clicking the backdrop (the dialog element itself) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="project-dialog-title"
      className="m-auto w-[min(640px,calc(100vw-24px))] max-h-[calc(100vh-48px)] rounded-tile bg-tile p-0 text-ink shadow-2xl"
    >
      {project && (
        <div className="p-7 sm:p-9">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                {project.tag}
              </p>
              <h2
                id="project-dialog-title"
                className="mt-2 text-3xl font-extrabold leading-none tracking-[-0.02em] sm:text-4xl"
              >
                {project.name}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {project.client} · {project.role} · {project.company}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-canvas transition-colors hover:bg-lime"
            >
              <X className="size-5" />
            </button>
          </div>

          <ul className="mt-7 space-y-3 text-[15px] leading-relaxed text-body">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-blue" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span key={s} className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold">
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}
