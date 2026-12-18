"use client";

import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Header({ onOpenResume }: { onOpenResume: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>("#top");
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current, {
          yPercent: -140,
          opacity: 0,
          duration: 0.85,
          delay: 0.25,
          ease: "back.out(1.5)",
        });
      });
    },
    { scope: ref }
  );

  // Scrollspy for active nav pill
  useEffect(() => {
    const ids = ["top", "work", "about", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const linkClass = (href: string) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition md:px-4 ${
      active === href
        ? "bg-marigold text-wine"
        : "text-cream hover:bg-white/12"
    }`;

  return (
    <header
      ref={ref}
      className="pointer-events-none fixed inset-x-0 top-5 z-50 flex flex-col items-center px-14 sm:top-12 sm:px-20"
    >
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex w-full max-w-xl items-center justify-between gap-1 rounded-full border-2 border-wine bg-maroon px-2 py-1.5 text-cream shadow-[5px_5px_0_var(--color-wine)] md:px-3"
      >
        {/* Desktop left links */}
        <div className="hidden items-center gap-1 sm:flex">
          {nav.slice(0, 2).map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
              className={linkClass(item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          className="rounded-full px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-cream hover:bg-white/12 sm:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        {/* Center Monogram */}
        <a
          href="#top"
          aria-label={`${profile.name} home`}
          className="mx-1 grid size-10 shrink-0 place-items-center rounded-full border-2 border-wine bg-marigold font-display text-lg font-extrabold text-maroon transition-transform hover:rotate-12"
        >
          {profile.monogram}
        </a>

        {/* Desktop right links + Resume */}
        <div className="flex items-center gap-1">
          <a
            href={nav[2].href}
            aria-current={active === nav[2].href ? "location" : undefined}
            className={`hidden sm:inline-block ${linkClass(nav[2].href)}`}
          >
            {nav[2].label}
          </a>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenResume();
            }}
            className="cursor-pointer rounded-full border border-wine bg-cream px-3.5 py-2 text-xs font-bold text-maroon transition hover:bg-marigold sm:px-4 sm:text-sm"
          >
            Resume
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <ul
          id="mobile-nav-drawer"
          className="pointer-events-auto mt-2.5 flex w-full max-w-xs flex-col gap-1 rounded-2xl border-2 border-wine bg-paper p-2 text-wine shadow-[6px_6px_0_var(--color-wine)] sm:hidden"
        >
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active === item.href ? "location" : undefined}
                className={`block rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  active === item.href ? "bg-marigold text-wine" : "hover:bg-cream"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
