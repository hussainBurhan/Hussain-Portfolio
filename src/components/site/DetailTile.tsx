"use client";

import { useState, type ReactNode } from "react";
import type { Detail } from "@/types";
import { DetailDialog } from "./DetailDialog";
import { RevealPill } from "./ui";

/** Artwork with a caption; the whole tile opens the full details. */
export function DetailTile({
  title,
  caption,
  detail,
  art,
  artClassName,
  className = "",
}: {
  title: string;
  caption?: string;
  detail: Detail;
  art: ReactNode;
  artClassName: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <article className={className}>
      <div className="group relative">
        <div className={`relative overflow-hidden ${artClassName}`}>
          {art}
          <RevealPill label="See details" />
        </div>
        <h3 className="mt-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className="stretched display block text-left text-[clamp(26px,calc(var(--u)*2.5),40px)] leading-[0.85]"
          >
            {title}
          </button>
        </h3>
        {caption && <p className="copy mt-4">{caption}</p>}
      </div>
      <DetailDialog detail={open ? detail : null} onClose={() => setOpen(false)} />
    </article>
  );
}
