"use client";

import { useEffect } from "react";

/** Adds `is-in` to each `.reveal` element the first time it scrolls into view. */
export function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      // Fires once an element's top is 12% above the bottom of the screen, however tall it is.
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
