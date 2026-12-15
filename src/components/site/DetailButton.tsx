"use client";

import { useState } from "react";
import type { Detail } from "@/types";
import { DetailDialog } from "./DetailDialog";

/** A card's heading. It makes the whole card clickable and opens the full details. */
export function DetailButton({
  title,
  detail,
  className = "",
}: {
  title: string;
  detail: Detail;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <h3 className={className}>
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="stretched text-left uppercase">
          {title}
        </button>
      </h3>
      <DetailDialog detail={open ? detail : null} onClose={() => setOpen(false)} />
    </>
  );
}
