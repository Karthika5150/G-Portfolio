"use client";

import { useMemo, useRef, useState } from "react";
import { works, type Work } from "@/data/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import ModalDialog from "./ModalDialog";

const CATEGORIES: Array<"All" | Work["category"]> = ["All", "SaaS & CRM", "B2C Web", "Mobile App"];

export default function Works() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<"All" | Work["category"]>("All");
  const [selected, setSelected] = useState<Work | null>(null);

  const visibleWorks = useMemo(
    () => (filter === "All" ? works : works.filter((w) => w.category === filter)),
    [filter]
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-heading] > *", {
          y: 36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-heading]", start: "top 86%" },
        });
      });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-work]").forEach((card) => {
          const clip = card.querySelector("[data-clip]");
          const media = card.querySelector("[data-media]");
          const text = card.querySelectorAll("[data-text] > *");

          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 82%" } })
            .fromTo(
              clip,
              { clipPath: "inset(0% 0% 100% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power4.inOut", clearProps: "clipPath" }
            )
            .from(text, { y: 24, opacity: 0, duration: 0.65, stagger: 0.08, ease: "power3.out" }, "-=0.45");

          gsap.fromTo(
            media,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
        ScrollTrigger.refresh();
      });
    },
    { scope: root, dependencies: [filter] }
  );

  const selectedIndex = selected ? works.findIndex((w) => w.id === selected.id) : -1;
  const openNextCase = () => {
    if (selectedIndex < 0) return;
    setSelected(works[(selectedIndex + 1) % works.length]);
  };
  const openPrevCase = () => {
    if (selectedIndex < 0) return;
    setSelected(works[(selectedIndex - 1 + works.length) % works.length]);
  };

  return (
    <section ref={root} id="work" className="bg-paper px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-heading>
            <p className="font-bold uppercase tracking-widest text-maroon/70 text-xs md:text-sm">
              featured works
            </p>
            <h2
              className="mt-1 font-display font-extrabold text-maroon"
              style={{ fontSize: "clamp(2rem, 1.3rem + 3vw, 3.75rem)" }}
            >
              Problems I solved
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full border-2 border-wine px-4 py-1.5 text-sm font-bold transition ${
                    active
                      ? "bg-maroon text-cream shadow-[3px_3px_0_var(--color-wine)]"
                      : "bg-cream text-wine hover:bg-marigold"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 space-y-16 md:space-y-24">
          {visibleWorks.map((w, i) => (
            <article
              key={w.id}
              data-work
              className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                i % 2 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setSelected(w)}
                aria-label={`Open ${w.subtitle} case study`}
                className="frame group block w-full cursor-pointer text-left focus-visible:rounded-xl"
              >
                <div
                  data-clip
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-wine shadow-[6px_6px_0_var(--color-wine)] transition-transform duration-300 group-hover:-translate-y-1"
                >
                  <div
                    data-media
                    className="absolute inset-0 scale-[1.12] transition-transform duration-500 group-hover:scale-[1.16]"
                    style={{
                      background: w.image ? undefined : `linear-gradient(135deg, ${w.from}, ${w.to})`,
                    }}
                  >
                    {w.image && (
                      <img
                        src={w.image}
                        alt={w.subtitle}
                        width={800}
                        height={600}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    )}
                  </div>
                </div>
              </button>

              <div data-text>
                <ul className="flex flex-wrap gap-2">
                  {w.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border-2 border-wine bg-cream px-3 py-1 text-xs font-bold text-wine md:text-sm"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-maroon/70">
                  {w.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight text-maroon md:text-4xl">
                  {w.title}
                </h3>
                <p className="mt-3 max-w-md text-wine/85 md:text-lg">{w.desc}</p>

                {/* Quick Metrics Preview */}
                <dl className="mt-5 grid max-w-md grid-cols-3 gap-2">
                  {w.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-wine/30 bg-cream/90 px-2.5 py-2"
                    >
                      <dt className="font-display text-base font-extrabold text-maroon md:text-lg">
                        {m.value}
                      </dt>
                      <dd className="text-[11px] leading-tight text-wine/75">{m.label}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSelected(w)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-wine bg-maroon px-6 py-3 text-sm font-bold text-cream shadow-[4px_4px_0_var(--color-wine)] transition hover:-translate-y-0.5 hover:bg-wine md:text-base"
                  >
                    {w.cta}
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <ModalDialog open={Boolean(selected)} onClose={() => setSelected(null)} titleId="case-study-title">
        {selected && (
          <div className="space-y-6">
            <div>
              <span className="inline-block rounded-full border-2 border-wine bg-marigold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-wine">
                {selected.category} • {selected.timeline}
              </span>
              <h1
                id="case-study-title"
                className="mt-3 font-display text-2xl font-extrabold leading-tight text-maroon sm:text-3xl"
              >
                {selected.subtitle}
              </h1>
              <p className="mt-1 text-sm font-semibold text-wine/70">Role: {selected.role}</p>
            </div>

            {selected.image && (
              <div className="overflow-hidden rounded-2xl border-2 border-wine shadow-[4px_4px_0_var(--color-wine)]">
                <img
                  src={selected.image}
                  alt={selected.subtitle}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-3">
              {selected.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border-2 border-wine bg-cream p-4 shadow-[3px_3px_0_var(--color-wine)]"
                >
                  <p className="font-display text-2xl font-extrabold text-maroon">{m.value}</p>
                  <p className="mt-1 text-xs font-semibold text-wine/80">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-wine/30 bg-cream/60 p-4">
                <h2 className="font-display text-lg font-extrabold text-maroon">The Problem</h2>
                <p className="mt-2 text-sm leading-relaxed text-wine/85">{selected.problem}</p>
              </div>
              <div className="rounded-2xl border-2 border-wine/30 bg-cream/60 p-4">
                <h2 className="font-display text-lg font-extrabold text-leaf">What We Built</h2>
                <p className="mt-2 text-sm leading-relaxed text-wine/85">{selected.solution}</p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-maroon/80">
                Deliverables
              </h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {selected.deliverables.map((d) => (
                  <li
                    key={d}
                    className="rounded-full border border-wine bg-white px-3 py-1 text-xs font-bold text-wine"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-wine/15 pt-4">
              <button
                type="button"
                onClick={openPrevCase}
                className="cursor-pointer rounded-full border-2 border-wine bg-cream px-4 py-2 text-sm font-bold text-wine hover:bg-marigold"
              >
                ← Previous case study
              </button>
              <button
                type="button"
                onClick={openNextCase}
                className="cursor-pointer rounded-full border-2 border-wine bg-maroon px-4 py-2 text-sm font-bold text-cream hover:bg-wine"
              >
                Next case study →
              </button>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
