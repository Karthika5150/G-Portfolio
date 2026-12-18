"use client";

import { useRef } from "react";
import Marquee from "./Marquee";
import { profile, tools, stickers } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Hero({ onOpenContact }: { onOpenContact: () => void }) {
  const root = useRef<HTMLElement>(null);
  const words = profile.headline.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.15,
        });
        tl.from("[data-chip]", { y: 24, opacity: 0, duration: 0.55 })
          .from(
            "[data-word]",
            { yPercent: 115, duration: 0.9, stagger: 0.08 },
            "-=0.25",
          )
          .from("[data-sub]", { y: 20, opacity: 0, duration: 0.65 }, "-=0.55")
          .from(
            "[data-cta] > *",
            { y: 18, opacity: 0, duration: 0.5, stagger: 0.09 },
            "-=0.45",
          )
          .from(
            "[data-sticker]",
            {
              scale: 0,
              rotation: -45,
              opacity: 0,
              duration: 0.85,
              ease: "back.out(1.7)",
              stagger: 0.1,
            },
            "-=0.95",
          )
          .from(
            "[data-badge]",
            {
              scale: 0,
              rotation: 160,
              opacity: 0,
              duration: 1,
              ease: "back.out(1.4)",
            },
            "-=0.65",
          );

        const st = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.utils.toArray<HTMLElement>("[data-sticker]").forEach((el, i) => {
          gsap.to(el, {
            yPercent: (i % 2 ? -1 : 1) * (48 + i * 12),
            ease: "none",
            scrollTrigger: st,
          });
        });
        gsap.to("[data-headline]", {
          yPercent: -16,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: st,
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className=" relative flex min-h-dvh flex-col overflow-hidden bg-[radial-gradient(circle,_#e79a0d_0%,_#8c2222_100%)]"
    >
      <div className="pt-28 flex flex-col justify-between 2xl:pt-52 min-h-dvh bg-[url('/images/spiral-header.svg')] w-full bg-no-repeat bg-top ">
        <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-12 text-center">
          {/* Floating Illustrated Stickers (swap paths in data/content.ts) */}
          {stickers.map((s) => (
            <div
              key={s.id}
              data-sticker
              className={`pointer-events-none absolute z-10 ${s.pos}`}
            >
              <span
                className={`${s.size} ${s.bg} motion-float grid place-items-center overflow-hidden rounded-full border-2 border-wine text-2xl shadow-[4px_4px_0_var(--color-wine)] md:text-5xl`}
                style={{ ["--r" as string]: s.rot, animationDelay: s.delay }}
              >
                {s.image ? (
                  <img
                    src={s.image}
                    alt={s.label}
                    width={120}
                    height={120}
                    fetchPriority="high"
                    loading="eager"
                    className="size-full object-cover"
                  />
                ) : (
                  <span aria-hidden="true">{s.emoji}</span>
                )}
              </span>
            </div>
          ))}

          {/* Hero Copy */}
          <div
            data-headline
            className="relative z-20 flex max-w-4xl flex-col items-center"
          >
            <div
              data-chip
              className="flex flex-wrap items-center justify-center gap-2"
            >
              <span className="rounded-full border-2 border-wine bg-paper px-4 py-1.5 text-sm font-bold text-maroon shadow-[3px_3px_0_var(--color-wine)] md:text-base">
                Hi, I&apos;m {profile.firstName} ✿
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-wine bg-leaf px-3.5 py-1.5 text-xs font-bold text-cream md:text-sm">
                <span
                  className="size-2 rounded-full bg-marigold"
                  aria-hidden="true"
                />
                {profile.availability}
              </span>
            </div>

            <h1
              className="mt-6 flex max-w-4xl flex-wrap justify-center gap-x-[0.24em] font-display font-extrabold leading-[0.98] tracking-tight text-maroon"
              style={{ fontSize: "clamp(2.4rem, 1.5rem + 4.4vw, 5.4rem)" }}
            >
              {words.map((w, i) => (
                <span
                  key={i}
                  className="inline-block overflow-hidden pb-[0.08em]"
                >
                  <span data-word className="inline-block">
                    {w}
                  </span>
                </span>
              ))}
            </h1>

            <p
              data-sub
              className="mt-5 max-w-xl text-base leading-relaxed text-wine/85 md:text-lg"
            >
              {profile.subheadline}
            </p>

            <div
              data-cta
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <a
                href="#work"
                className="rounded-full border-2 border-wine bg-maroon px-6 py-3 text-sm font-bold text-cream shadow-[4px_4px_0_var(--color-wine)] transition hover:-translate-y-0.5 hover:bg-wine md:text-base"
              >
                See my work
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                className="cursor-pointer rounded-full border-2 border-wine bg-paper px-6 py-3 text-sm font-bold text-maroon shadow-[4px_4px_0_var(--color-wine)] transition hover:-translate-y-0.5 hover:bg-marigold md:text-base"
              >
                Say hello
              </button>
            </div>
          </div>

          {/* Spinning Marigold Seal */}
          <div
            data-badge
            className="relative z-20 mt-10 md:absolute md:bottom-7 md:left-1/2 md:mt-0 md:-translate-x-[430px]"
          >
            <svg
              viewBox="0 0 120 120"
              className="motion-spin-slow size-24 drop-shadow-[3px_3px_0_var(--color-wine)] md:size-28"
              aria-label={`${profile.years} years of experience`}
              role="img"
            >
              <defs>
                <path
                  id="exp-circ"
                  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <circle
                cx="60"
                cy="60"
                r="57"
                fill="var(--color-marigold)"
                stroke="var(--color-wine)"
                strokeWidth="2.5"
              />
              <text
                className="fill-wine text-[10px] font-bold uppercase"
                letterSpacing="1.8"
              >
                <textPath href="#exp-circ">{`${profile.years} yrs experience • ${profile.years} yrs experience • `}</textPath>
              </text>
              <text
                x="60"
                y="68"
                textAnchor="middle"
                className="fill-wine font-display text-2xl font-extrabold"
              >
                {profile.years}
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom Tools Marquee with WCAG Pause/Play Control */}
        <Marquee
          showToggle
          label="design and engineering tools ticker"
          className="border-y-2 border-wine bg-maroon py-3.5 pr-20 text-cream"
        >
          {tools.map((t) => (
            <span
              key={t}
              className="mx-6 flex items-center gap-6 font-display text-lg font-bold tracking-wide md:text-2xl"
            >
              {t}
              <span aria-hidden="true" className="text-marigold">
                ✺
              </span>
            </span>
          ))}
        </Marquee>
        
        <div className="h-[600px]">

        </div>
      </div>
    </section>
  );
}
