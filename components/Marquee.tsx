"use client";

import { useState } from "react";

export default function Marquee({
  children,
  className = "",
  slow = false,
  reverse = false,
  label = "scrolling banner",
  showToggle = false,
}: {
  children: React.ReactNode;
  className?: string;
  slow?: boolean;
  reverse?: boolean;
  label?: string;
  showToggle?: boolean;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${slow ? "motion-marquee-slow" : "motion-marquee"} ${
          paused ? "marquee-paused" : ""
        }`}
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>

      {showToggle && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? `Play ${label}` : `Pause ${label}`}
          className="absolute right-2.5 top-1/2 z-10 -translate-y-1/2 rounded-full border-2 border-wine bg-paper px-2.5 py-1 text-xs font-bold text-wine shadow-[2px_2px_0_var(--color-wine)] transition hover:bg-marigold"
        >
          {paused ? "Play" : "Pause"}
        </button>
      )}
    </div>
  );
}
