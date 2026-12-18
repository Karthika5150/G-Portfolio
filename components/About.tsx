"use client";

import { useRef } from "react";
import { clientBadges, experiences, profile } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";

export default function About({ onOpenResume }: { onOpenResume: () => void }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-about-left] > *", {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 82%" },
        });
        gsap.from("[data-exp-card]", {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-exp-list]", start: "top 85%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="about"
      className="bg-kitsch-dots border-y-2 border-wine bg-cream px-5 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div data-about-left>
          <p className="text-xs font-bold uppercase tracking-widest text-maroon/70 md:text-sm">
            about &amp; journey
          </p>
          <h2
            className="mt-1 font-display font-extrabold leading-tight text-maroon"
            style={{ fontSize: "clamp(2rem, 1.3rem + 3vw, 3.5rem)" }}
          >
            Design systems meet hands-on code
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-wine/85 md:text-lg">
            Over {profile.years} years across startups and consulting teams, I&apos;ve helped founders turn
            messy spreadsheets into intuitive SaaS products, launched consumer web portals, and shipped
            interactive prototypes directly in code.
          </p>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-maroon/70">
              Brands &amp; Teams Worked With
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {clientBadges.map((b) => (
                <li
                  key={b}
                  className="rounded-full border-2 border-wine bg-paper px-3.5 py-1.5 text-sm font-bold text-maroon shadow-[2px_2px_0_var(--color-wine)]"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-wine bg-marigold px-6 py-3 text-sm font-extrabold text-wine shadow-[4px_4px_0_var(--color-wine)] transition hover:-translate-y-0.5 hover:bg-maroon hover:text-cream md:text-base"
          >
            Open interactive resume
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <ul data-exp-list className="space-y-4">
          {experiences.map((exp, idx) => (
            <li
              key={exp.company}
              data-exp-card
              className="rounded-2xl border-2 border-wine bg-paper p-5 shadow-[6px_6px_0_var(--color-wine)] transition hover:-translate-y-0.5"
              style={{ rotate: idx % 2 === 0 ? "-0.5deg" : "0.5deg" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-maroon px-3 py-0.5 text-[11px] font-bold tracking-wider text-cream">
                  {exp.tag}
                </span>
                <span className="text-xs font-bold text-wine/70">{exp.period}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-extrabold text-maroon md:text-2xl">
                {exp.role} · <span className="text-leaf">{exp.company}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-wine/85 md:text-base">
                {exp.highlight}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
