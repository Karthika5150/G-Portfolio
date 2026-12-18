"use client";

import { useRef, useState } from "react";
import { posts, type Post } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";
import ModalDialog from "./ModalDialog";

export default function Posts() {
  const root = useRef<HTMLElement>(null);
  const [activePost, setActivePost] = useState<Post | null>(null);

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
          scrollTrigger: { trigger: "[data-heading]", start: "top 85%" },
        });
        gsap.from("[data-post]", {
          y: 60,
          opacity: 0,
          rotation: 5,
          duration: 0.75,
          stagger: 0.1,
          ease: "back.out(1.3)",
          scrollTrigger: { trigger: "[data-grid]", start: "top 82%" },
        });
      });
    },
    { scope: root }
  );

  const activeIdx = activePost ? posts.findIndex((p) => p.id === activePost.id) : -1;

  return (
    <section ref={root} className="bg-kitsch-dots bg-cream px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div data-heading>
          <p className="text-xs font-bold uppercase tracking-widest text-maroon/70 md:text-sm">
            my posts
          </p>
          <h2
            className="mt-1 font-display font-extrabold text-maroon"
            style={{ fontSize: "clamp(2rem, 1.3rem + 3vw, 3.75rem)" }}
          >
            Place where I dump my ideas
          </h2>
        </div>

        <ul data-grid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <li key={p.id} data-post>
              <button
                type="button"
                onClick={() => setActivePost(p)}
                className="group flex h-full min-h-52 w-full cursor-pointer flex-col justify-between rounded-2xl border-2 border-wine bg-paper p-5 text-left shadow-[6px_6px_0_var(--color-wine)] transition hover:-translate-y-1 hover:rotate-0 hover:bg-white"
                style={{ rotate: `${(i % 3) - 1}deg` }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-wine bg-marigold px-2.5 py-0.5 text-[11px] font-bold text-wine">
                      {p.tag}
                    </span>
                    <span className="text-xs font-semibold text-wine/65">{p.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold leading-snug text-maroon group-hover:text-wine">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-wine/75">{p.excerpt}</p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-maroon group-hover:underline">
                  Read notes <span aria-hidden="true">→</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Post Reader Dialog */}
      <ModalDialog open={Boolean(activePost)} onClose={() => setActivePost(null)} titleId="post-reader-title">
        {activePost && (
          <article className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border-2 border-wine bg-marigold px-3 py-1 text-xs font-extrabold text-wine">
                {activePost.tag}
              </span>
              <span className="text-xs font-bold text-wine/65">
                {activePost.date} • {activePost.readTime}
              </span>
            </div>

            <h1 id="post-reader-title" className="font-display text-2xl font-extrabold leading-tight text-maroon sm:text-3xl">
              {activePost.title}
            </h1>

            <p className="rounded-xl border-l-4 border-marigold bg-cream p-3.5 text-sm font-semibold italic text-wine/85">
              {activePost.excerpt}
            </p>

            <div className="space-y-4 text-base leading-relaxed text-wine/90">
              {activePost.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap justify-between gap-3 border-t-2 border-wine/15 pt-4">
              <button
                type="button"
                onClick={() => setActivePost(posts[(activeIdx - 1 + posts.length) % posts.length])}
                className="cursor-pointer rounded-full border-2 border-wine bg-cream px-4 py-2 text-sm font-bold text-wine hover:bg-marigold"
              >
                ← Previous note
              </button>
              <button
                type="button"
                onClick={() => setActivePost(posts[(activeIdx + 1) % posts.length])}
                className="cursor-pointer rounded-full border-2 border-wine bg-maroon px-4 py-2 text-sm font-bold text-cream hover:bg-wine"
              >
                Next note →
              </button>
            </div>
          </article>
        )}
      </ModalDialog>
    </section>
  );
}
