"use client";

import { useRef } from "react";
import Marquee from "./Marquee";
import { impact } from "@/data/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function Impact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-title]", {
          y: 44,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-title]", start: "top 85%" },
        });
        gsap.from("[data-skew]", {
          y: 70,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-skew]", start: "top 90%" },
        });

        const el = root.current?.querySelector<HTMLElement>("[data-skew]");
        if (!el) return;
        const setSkew = gsap.quickSetter(el, "skewX", "deg");
        const clamp = gsap.utils.clamp(-8, 8);
        const proxy = { skew: 0 };

        ScrollTrigger.create({
          onUpdate: (self) => {
            const s = clamp(self.getVelocity() / -260);
            if (Math.abs(s) > Math.abs(proxy.skew)) {
              proxy.skew = s;
              gsap.to(proxy, {
                skew: 0,
                duration: 0.8,
                ease: "power3",
                overwrite: true,
                onUpdate: () => setSkew(proxy.skew),
              });
            }
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="overflow-hidden border-b-2 border-wine bg-marigold py-16 md:py-24">
      <div className="px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-wine/75 md:text-sm">
          measurable outcomes
        </p>
        <h2
          data-title
          className="mt-1 font-display font-extrabold text-wine"
          style={{ fontSize: "clamp(2rem, 1.3rem + 3vw, 3.75rem)" }}
        >
          Impact in numbers
        </h2>
      </div>

      <div data-skew className="mt-10">
        <Marquee slow showToggle label="impact metrics ticker" className="py-2">
          {impact.map((c) => (
            <div
              key={c.big + c.tag}
              className="mx-3 flex h-52 w-64 shrink-0 flex-col justify-between rounded-2xl border-2 border-wine bg-cream p-5 shadow-[6px_6px_0_var(--color-wine)] md:h-60 md:w-72"
            >
              <div>
                <h3 className="font-display text-3xl font-extrabold text-maroon md:text-4xl">
                  {c.big}
                </h3>
                <p className="mt-2 text-sm font-medium text-wine/85 md:text-base">{c.sub}</p>
              </div>
              <span className="self-start rounded-full border border-wine bg-maroon px-3 py-1 text-xs font-bold text-cream">
                {c.tag}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
