"use client";

import { useRef, useState } from "react";
import { profile, contactImages } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Footer({
  onOpenResume,
  onOpenContact,
}: {
  onOpenResume: () => void;
  onOpenContact: () => void;
}) {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-foot] > *", {
          y: 36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-foot]", start: "top 86%" },
        });
        gsap.from("[data-card]", {
          y: -90,
          opacity: 0,
          rotation: () => gsap.utils.random(-10, 10),
          duration: 0.9,
          stagger: 0.14,
          ease: "bounce.out",
          scrollTrigger: { trigger: "[data-cards]", start: "top 86%" },
        });
      });
    },
    { scope: root }
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer ref={root} id="contact" className="border-t-2 border-wine bg-wine px-5 pt-20 pb-10 text-cream">
      <div className="mx-auto max-w-5xl text-center">
        <div data-foot>
          <p className="text-xs font-bold uppercase tracking-widest text-marigold">get in touch</p>
          <h2
            className="mt-2 font-display font-extrabold"
            style={{ fontSize: "clamp(2rem, 1.3rem + 3vw, 3.75rem)" }}
          >
            Let&apos;s connect &amp; build something
          </h2>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm sm:text-base">
            <a
              className="underline underline-offset-4 transition hover:text-marigold"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="cursor-pointer rounded-full border border-cream/40 bg-white/10 px-3 py-1 text-xs font-bold transition hover:bg-marigold hover:text-wine"
            >
              {copied ? "Copied ✓" : "Copy email"}
            </button>
            <span aria-hidden="true" className="text-cream/40">
              •
            </span>
            <a
              className="underline underline-offset-4 transition hover:text-marigold"
              href={`tel:+${profile.phoneRaw}`}
            >
              {profile.phone}
            </a>
          </div>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </div>

        {/* Tactile Contact Cards */}
        <ul data-cards className="mt-12 grid gap-5 sm:grid-cols-3">
          <li data-card>
            <button
              type="button"
              onClick={onOpenContact}
              className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-cream/85 bg-marigold p-6 font-display text-xl font-extrabold text-wine shadow-[6px_6px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:rotate-0"
              style={{ rotate: "-2.5deg" }}
            >
              <img
                src={contactImages.mail}
                alt="Send a message illustration"
                width={96}
                height={96}
                loading="lazy"
                className="size-24 rounded-2xl border-2 border-wine object-cover"
              />
              <span>Mail / Say Hello</span>
            </button>
          </li>

          <li data-card>
            <a
              href={`https://wa.me/${profile.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-cream/85 bg-leaf p-6 font-display text-xl font-extrabold text-white shadow-[6px_6px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:rotate-0"
              style={{ rotate: "2deg" }}
            >
              <img
                src={contactImages.whatsapp}
                alt="WhatsApp chat illustration"
                width={96}
                height={96}
                loading="lazy"
                className="size-24 rounded-2xl border-2 border-wine object-cover"
              />
              <span>WhatsApp me</span>
            </a>
          </li>

          <li data-card>
            <button
              type="button"
              onClick={onOpenResume}
              className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-cream/85 bg-blush p-6 font-display text-xl font-extrabold text-wine shadow-[6px_6px_0_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:rotate-0"
              style={{ rotate: "-1.5deg" }}
            >
              <img
                src={contactImages.resume}
                alt="Resume document illustration"
                width={96}
                height={96}
                loading="lazy"
                className="size-24 rounded-2xl border-2 border-wine object-cover"
              />
              <span>My resume</span>
            </button>
          </li>
        </ul>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/70 sm:text-sm">
          <p>{profile.footerNote}</p>
          <div className="flex items-center gap-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-marigold underline underline-offset-4 hover:text-cream"
            >
              LinkedIn ↗
            </a>
            <a href="#top" className="font-bold text-cream/85 hover:text-marigold">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
