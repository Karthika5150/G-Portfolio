"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

function NimbuMirchiCharm({
  side,
  onSwing,
}: {
  side: "left" | "right";
  onSwing: (side: "left" | "right") => void;
}) {
  const charmRef = useRef<HTMLButtonElement>(null);

  const triggerSwing = () => {
    onSwing(side);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !charmRef.current) return;
    gsap.fromTo(
      charmRef.current,
      { rotation: side === "left" ? -18 : 18 },
      { rotation: 0, duration: 1.8, ease: "elastic.out(1.2, 0.35)", transformOrigin: "50% 0%" }
    );
  };

  return (
    <button
      ref={charmRef}
      type="button"
      onClick={triggerSwing}
      onMouseEnter={triggerSwing}
      aria-label={`Interactive ${side} Nimbu Mirchi good-luck charm`}
      title="Nimbu-Mirchi • Click to swing!"
      className="motion-sway group pointer-events-auto relative origin-top cursor-pointer select-none focus-visible:rounded-xl"
      style={{ animationDelay: side === "right" ? "-2.2s" : "0s" }}
    >
      <svg
        viewBox="0 0 84 196"
        className="h-28 w-12 drop-shadow-[0_4px_4px_rgba(42,4,8,0.22)] transition-transform group-hover:scale-105 sm:h-36 sm:w-14 md:h-44 md:w-[4.25rem]"
        aria-hidden="true"
      >
        {/* Top brass ring & knotted thread */}
        <circle cx="42" cy="8" r="5" fill="#f2a516" stroke="#2a0408" strokeWidth="2.5" />
        <line x1="42" y1="12" x2="42" y2="178" stroke="#2a0408" strokeWidth="2.6" strokeLinecap="round" />

        {/* Small marigold flower cap */}
        <g transform="translate(42 29)">
          <circle r="12" fill="#f2a516" stroke="#2a0408" strokeWidth="2.2" />
          <circle cx="-5" cy="-4" r="4.5" fill="#e0531f" />
          <circle cx="5" cy="-4" r="4.5" fill="#e0531f" />
          <circle cx="-5" cy="4" r="4.5" fill="#e0531f" />
          <circle cx="5" cy="4" r="4.5" fill="#e0531f" />
          <circle r="4.2" fill="#4d050c" />
        </g>

        {/* Bright Yellow Lemon (Nimbu) */}
        <g transform="translate(42 59)">
          <ellipse cx="0" cy="0" rx="19" ry="16" fill="#ffd43b" stroke="#2a0408" strokeWidth="2.5" />
          <circle cx="-19" cy="0" r="3" fill="#ffd43b" stroke="#2a0408" strokeWidth="2" />
          <circle cx="19" cy="0" r="3" fill="#ffd43b" stroke="#2a0408" strokeWidth="2" />
          <ellipse cx="-6" cy="-5" rx="5" ry="2.6" fill="#fff8d6" transform="rotate(-18 -6 -5)" />
          <circle cx="6" cy="5" r="1.2" fill="#d99a00" />
          <circle cx="10" cy="1" r="1.1" fill="#d99a00" />
        </g>

        {/* 5 Glossy Green Chillies (Mirchi) alternating angles */}
        <g transform="translate(42 86)">
          <path d="M-24,-4 C-12,7 12,7 24,-4 C18,8 -18,9 -24,-4 Z" fill="#3f6b3a" stroke="#2a0408" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M-14,0 C-4,4 8,3 14,-1" stroke="#8ad167" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
        <g transform="translate(42 103)">
          <path d="M25,-3 C11,8 -13,8 -24,-4 C-17,9 19,10 25,-3 Z" fill="#4c8c38" stroke="#2a0408" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M14,0 C4,4 -8,3 -14,-1" stroke="#a3e679" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
        <g transform="translate(42 120)">
          <path d="M-23,-4 C-11,7 12,7 23,-3 C17,9 -17,9 -23,-4 Z" fill="#3f6b3a" stroke="#2a0408" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M-13,0 C-4,4 8,3 13,-1" stroke="#8ad167" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
        <g transform="translate(42 137)">
          <path d="M23,-3 C10,8 -12,8 -22,-3 C-16,9 17,9 23,-3 Z" fill="#4c8c38" stroke="#2a0408" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M12,0 C3,4 -7,3 -13,-1" stroke="#a3e679" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
        <g transform="translate(42 154)">
          <path d="M-20,-3 C-9,7 10,7 20,-3 C15,8 -15,8 -20,-3 Z" fill="#3f6b3a" stroke="#2a0408" strokeWidth="2.2" strokeLinejoin="round" />
        </g>

        {/* Charcoal + Red Bead at bottom */}
        <circle cx="42" cy="172" r="5" fill="#2a0408" />
        <circle cx="42" cy="182" r="3.5" fill="#e0531f" stroke="#2a0408" strokeWidth="1.6" />
      </svg>
    </button>
  );
}

export default function TopToran() {
  const [badge, setBadge] = useState<string | null>(null);

  const handleSwing = (side: "left" | "right") => {
    setBadge(side === "left" ? "Nazar Suraksha ✨" : "Good Vibes Only 🌶️🍋");
    window.setTimeout(() => setBadge(null), 1800);
  };

  return (
    <div
      aria-label="Top festive marigold toran and nimbu-mirchi charms"
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
    >
      {/* Top scalloped mango-leaf & marigold garland strip */}
      <div className="h-3.5 w-full overflow-hidden border-b-2 border-wine bg-maroon sm:h-4">
        <div
          className="h-full w-full opacity-95"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #f2a516 0 18px, #e0531f 18px 34px, #3f6b3a 34px 52px, #f2a516 52px 70px)",
          }}
        />
      </div>

      {/* Hanging Mango Leaf Scallops across top */}
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="h-4 w-full sm:h-6"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }).map((_, idx) => {
          const x = idx * 60;
          const color = idx % 3 === 0 ? "#3f6b3a" : idx % 3 === 1 ? "#f2a516" : "#4d050c";
          return (
            <g key={idx}>
              <path
                d={`M${x},0 Q${x + 30},32 ${x + 60},0 Z`}
                fill={color}
                stroke="#2a0408"
                strokeWidth="2"
              />
              <circle cx={x + 30} cy="7" r="4.5" fill="#fbf1e0" stroke="#2a0408" strokeWidth="1.5" />
            </g>
          );
        })}
      </svg>

      {/* Left & Right Hanging Nimbu-Mirchi (Lemon + Green Chilli) Charms */}
      <div className="mx-auto flex max-w-[1440px] justify-between px-2 sm:px-6 lg:px-10">
        <div className="-mt-3 sm:-mt-4">
          <NimbuMirchiCharm side="left" onSwing={handleSwing} />
        </div>
        <div className="-mt-3 sm:-mt-4">
          <NimbuMirchiCharm side="right" onSwing={handleSwing} />
        </div>
      </div>

      {/* Subtle feedback toast when user swings the nimbu-mirchi */}
      {badge && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full border-2 border-wine bg-marigold px-4 py-1 text-xs font-bold text-wine shadow-[3px_3px_0_var(--color-wine)]"
        >
          {badge}
        </div>
      )}
    </div>
  );
}
