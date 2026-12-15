"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Detail } from "@/types";
import { Tag } from "./ui";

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
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(720px,calc(100vw-24px))] overflow-y-auto rounded-[20px] border-2 border-ink bg-cream p-0 font-mono text-[15px] text-ink"
    >
      {detail && (
        <>
          <div className="flex items-start justify-between gap-6 border-b-2 border-ink bg-lime p-6 sm:p-9">
            <div>
              <p className="note">{"// "}{detail.eyebrow}</p>
              <h2 className="display mt-4 text-[clamp(36px,6vw,56px)] leading-[0.95]">{detail.title}</h2>
              {detail.meta && <p className="mt-4 text-[13px]">{detail.meta}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream transition-colors hover:bg-ink hover:text-lime"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="p-6 sm:p-9">
            <ul className="space-y-3.5 text-[14px] leading-[1.65]">
              {detail.points.map((p) => (
                <li key={p.text} className="flex gap-3">
                  <span aria-hidden>✳</span>
                  <span>
                    {p.text}
                    {p.note && <span className="block text-[13px] text-muted">{p.note}</span>}
                  </span>
                </li>
              ))}
            </ul>

            {detail.tags && (
              <ul className="dashed mt-8 flex flex-wrap gap-2 border-t-2 pt-6">
                {detail.tags.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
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
