"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Detail } from "@/types";

export function DetailDialog({
  detail,
  onClose,
}: {
  detail: Detail | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (detail && !dialog.open) dialog.showModal();
    if (!detail && dialog.open) dialog.close();
  }, [detail]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // Clicking the backdrop (the dialog element itself) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={detail?.title}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(720px,calc(100vw-24px))] overflow-y-auto bg-paper p-0 text-ink"
    >
      {detail && (
        <>
          <div className="flex items-start justify-between gap-6 bg-blue p-6 text-white sm:p-9">
            <div>
              <p className="text-xs uppercase tracking-[0.04em]">{detail.eyebrow}</p>
              <h2 className="display mt-5 text-[clamp(40px,7vw,60px)] leading-[0.85]">{detail.title}</h2>
              {detail.meta && <p className="mt-5 text-sm">{detail.meta}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-12 shrink-0 place-items-center rounded-full bg-sun text-ink transition-colors hover:bg-white"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="p-6 sm:p-9">
            <ul className="space-y-3.5 text-[15px] leading-relaxed text-body">
              {detail.points.map((p) => (
                <li key={p.text} className="flex gap-3.5">
                  <span aria-hidden className="mt-2 size-2 shrink-0 bg-blue" />
                  <span>
                    <span className={p.note ? "text-ink" : undefined}>{p.text}</span>
                    {p.note && <span className="block text-sm">{p.note}</span>}
                  </span>
                </li>
              ))}
            </ul>

            {detail.tags && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {detail.tags.map((t) => (
                  <li key={t} className="bg-card px-3 py-1.5 text-xs font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
