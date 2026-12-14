"use client";

import { useEffect, useState } from "react";

function format(timezone: string) {
  return new Date().toLocaleTimeString("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Live local time; renders nothing until mounted to avoid a hydration mismatch. */
export function LocalTime({ timezone }: { timezone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format(timezone));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timezone]);

  return <span suppressHydrationWarning>{time ?? "--:--"}</span>;
}
