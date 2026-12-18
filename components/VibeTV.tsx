"use client";

import { useEffect, useRef, useState } from "react";
import Marquee from "./Marquee";
import { channels, type TVChannel } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";
import ModalDialog from "./ModalDialog";

function playRetroBeep(freq = 520, duration = 0.05) {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    osc.onended = () => ctx.close();
  } catch {
    // Ignore blocked audio contexts safely
  }
}

function TVCanvas({
  scene,
  playing,
  vol,
}: {
  scene: TVChannel["scene"];
  playing: boolean;
  vol: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef({ active: false, lastX: 0, rotOffset: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let visible = true;
    let t = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const speedFactor = 0.65 + vol * 0.09;

      if (scene === "horizon") {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, "#1c0824");
        grad.addColorStop(0.58, "#581329");
        grad.addColorStop(1, "#f2a516");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Twinkling stars
        for (let i = 0; i < 24; i++) {
          const sx = ((i * 73 + t * 8) % w);
          const sy = (i * 29) % (h * 0.45);
          ctx.fillStyle = `rgba(251,241,224,${0.35 + 0.5 * Math.sin(t * 2 + i)})`;
          ctx.fillRect(sx, sy, 2, 2);
        }

        // Sun
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.42 + Math.sin(t * 0.6) * 5, 34, 0, Math.PI * 2);
        ctx.fillStyle = "#ffd43b";
        ctx.fill();

        // Parallax mountains
        const drawLayer = (amp: number, freq: number, baseY: number, speed: number, color: string) => {
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 8) {
            const y = baseY + Math.sin((x + t * speed) * freq) * amp + Math.cos((x - t * speed * 0.5) * freq * 0.6) * (amp * 0.5);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = color;
          ctx.fill();
        };
        drawLayer(16, 0.02, h * 0.62, 18, "#4d050c");
        drawLayer(12, 0.03, h * 0.78, 34, "#2a0408");
      } else if (scene === "globe") {
        ctx.fillStyle = "#16071c";
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.68;
        const cy = h * 0.52;
        const r = Math.min(w, h) * 0.34;
        const rot = t * 0.65 + dragRef.current.rotOffset;

        // Wireframe dots on 3D sphere
        for (let lat = -75; lat <= 75; lat += 15) {
          const phi = (lat * Math.PI) / 180;
          for (let lon = 0; lon < 360; lon += 18) {
            const theta = (lon * Math.PI) / 180 + rot;
            const x3 = r * Math.cos(phi) * Math.cos(theta);
            const y3 = r * Math.sin(phi);
            const z3 = r * Math.cos(phi) * Math.sin(theta);
            if (z3 > -r * 0.25) {
              const scale = (z3 + r * 1.8) / (r * 2.8);
              ctx.beginPath();
              ctx.arc(cx + x3, cy - y3, 1.5 + scale * 1.8, 0, Math.PI * 2);
              ctx.fillStyle = z3 > 0 ? "#f2a516" : "rgba(251,241,224,0.28)";
              ctx.fill();
            }
          }
        }
        // Equatorial orbit arc
        ctx.strokeStyle = "rgba(242,165,22,0.5)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 1.25, r * 0.35, -0.35, 0, Math.PI * 2);
        ctx.stroke();
      } else if (scene === "tunnel") {
        ctx.fillStyle = "#140414";
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.64;
        const cy = h * 0.5;
        for (let ring = 0; ring < 10; ring++) {
          const progress = ((ring / 10 + t * 0.22) % 1);
          const size = progress * Math.max(w, h) * 0.9;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * 0.3 + progress * 0.9);
          ctx.strokeStyle = ring % 2 === 0 ? `rgba(242,165,22,${1 - progress * 0.7})` : `rgba(244,201,184,${0.8 - progress * 0.6})`;
          ctx.lineWidth = 2.5;
          ctx.strokeRect(-size / 2, -size / 2, size, size);
          ctx.restore();
        }
      } else {
        // Kitsch marigold & nimbu-mirchi playground
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, "#3b0710");
        grad.addColorStop(1, "#6b121c");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        const glyphs = ["✿", "🍋", "🌶️", "☕", "✺"];
        for (let i = 0; i < 10; i++) {
          const gx = ((i * 61 + 40) % (w - 40)) + Math.sin(t * 1.3 + i) * 18;
          const gy = ((i * 47 + 30 + t * 28) % (h + 30)) - 15;
          ctx.font = "22px sans-serif";
          ctx.fillText(glyphs[i % glyphs.length], gx, gy);
        }
      }

      if (playing && visible && !reducedMotion) {
        t += 0.016 * speedFactor;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [scene, playing, vol]);

  return (
    <canvas
      ref={canvasRef}
      width={480}
      height={360}
      onPointerDown={(e) => {
        dragRef.current = { active: true, lastX: e.clientX, rotOffset: dragRef.current.rotOffset };
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.lastX;
        dragRef.current.rotOffset += dx * 0.01;
        dragRef.current.lastX = e.clientX;
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerLeave={() => {
        dragRef.current.active = false;
      }}
      aria-label="Interactive animated CRT display canvas"
      className="size-full cursor-grab object-cover active:cursor-grabbing"
    />
  );
}

export default function VibeTV() {
  const root = useRef<HTMLElement>(null);
  const first = useRef(true);
  const [i, setI] = useState(0);
  const [on, setOn] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [vol, setVol] = useState(6);
  const [soundFx, setSoundFx] = useState(false);
  const [labOpen, setLabOpen] = useState(false);

  const c = channels[i];

  const chirp = (freq?: number) => {
    if (soundFx) playRetroBeep(freq);
  };

  const next = () => {
    chirp(640);
    setI((p) => (p + 1) % channels.length);
  };
  const prev = () => {
    chirp(480);
    setI((p) => (p - 1 + channels.length) % channels.length);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = { trigger: "[data-tv]", start: "top 82%" };
        gsap.from("[data-tv]", {
          scale: 0.86,
          rotation: -3,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.4)",
          scrollTrigger: trigger,
        });
        gsap.from("[data-remote]", {
          x: 90,
          rotation: 6,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: trigger,
        });
      });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        "[data-screen]",
        { scaleY: 0.03, filter: "brightness(2.2)" },
        { scaleY: 1, filter: "brightness(1)", duration: 0.36, ease: "power2.out", clearProps: "filter,transform" }
      );
    },
    { scope: root, dependencies: [i, on] }
  );

  const btn =
    "grid size-11 cursor-pointer place-items-center rounded-full border-2 border-wine bg-paper text-base font-extrabold text-wine shadow-[2px_2px_0_var(--color-wine)] transition active:translate-y-0.5 hover:bg-marigold disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <section ref={root} className="overflow-hidden bg-maroon py-16 text-cream md:py-24">
      <Marquee
        reverse
        showToggle
        label="vibe coding ticker"
        className="border-y border-cream/20 py-2 pr-20 font-display text-4xl font-extrabold text-marigold/95 md:text-6xl"
      >
        {Array.from({ length: 8 }).map((_, k) => (
          <span key={k} className="mx-5 inline-flex items-center gap-5">
            VIBE CODING <span aria-hidden="true" className="text-cream/70">✺</span>
          </span>
        ))}
      </Marquee>

      <div className="mx-auto mt-12 grid max-w-5xl items-center gap-10 px-5 md:grid-cols-[1.45fr_1fr]">
        {/* Vintage Walnut CRT TV */}
        <div
          data-tv
          className="rounded-[2rem] border-4 border-wine bg-[#b9743a] p-4 shadow-[10px_10px_0_var(--color-wine)] md:p-6"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border-4 border-wine bg-[#120709]">
            {on ? (
              <div data-screen className="relative size-full">
                <TVCanvas scene={c.scene} playing={playing} vol={vol} />

                {/* CRT Text Overlay */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/80 via-black/25 to-black/35 p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-wine bg-marigold px-3 py-1 text-xs font-extrabold text-wine">
                      {c.number} {playing ? "▶ LIVE" : "❚❚ PAUSED"}
                    </span>
                    <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-cream/90">
                      {c.tag}
                    </span>
                  </div>

                  <div className="max-w-sm">
                    <h3 className="font-display text-2xl font-extrabold text-cream sm:text-3xl">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-cream/85 sm:text-sm">{c.desc}</p>
                    <div className="pointer-events-auto mt-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setLabOpen(true)}
                        className="cursor-pointer rounded-full border-2 border-wine bg-cream px-4 py-2 text-xs font-extrabold text-maroon shadow-[2px_2px_0_var(--color-wine)] transition hover:bg-marigold sm:text-sm"
                      >
                        Open experiment ↗
                      </button>
                      {c.scene === "globe" && (
                        <span className="text-[11px] font-semibold text-marigold">
                          Tip: drag screen to spin
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Live Volume Bar OSD */}
                <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold text-cream/90">
                  <span>VOL</span>
                  <div className="flex items-end gap-0.5" aria-hidden="true">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`w-1 rounded-sm ${
                          idx < vol ? "bg-marigold" : "bg-white/25"
                        }`}
                        style={{ height: `${6 + idx * 0.8}px` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Scanlines */}
                {playing && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-15"
                    style={{
                      background:
                        "repeating-linear-gradient(0deg, #000 0 2px, transparent 2px 4px)",
                    }}
                  />
                )}
              </div>
            ) : (
              <div className="grid size-full place-items-center text-center">
                <div>
                  <span className="mx-auto block size-2 rounded-full bg-red-500/70" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-widest text-white/45">
                    TV Standby • Press Power
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* TV Bezel Bottom Brass Bar */}
          <div className="mt-3 flex items-center justify-between px-2">
            <span className="font-display text-xs font-extrabold uppercase tracking-widest text-wine/85">
              ANKITRON CRT-98
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`size-2.5 rounded-full border border-wine ${
                  on ? "bg-lime-400" : "bg-red-700"
                }`}
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold text-wine/85">
                {on ? "ON" : "OFF"}
              </span>
            </div>
          </div>
        </div>

        {/* Physical Remote Controller */}
        <div
          data-remote
          className="mx-auto w-full max-w-xs rounded-3xl border-[3px] border-wine bg-cream p-5 text-wine shadow-[8px_8px_0_var(--color-wine)]"
        >
          <div className="flex items-center justify-between">
            <p className="font-display text-xl font-extrabold text-maroon">TV Remote</p>
            <button
              type="button"
              onClick={() => setSoundFx((s) => !s)}
              className="cursor-pointer rounded-full border border-wine bg-paper px-2.5 py-1 text-[11px] font-bold hover:bg-marigold"
            >
              {soundFx ? "SFX: ON" : "SFX: OFF"}
            </button>
          </div>

          {/* Direct Channel Number Pads */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            {channels.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                disabled={!on}
                onClick={() => {
                  chirp(500 + idx * 80);
                  setI(idx);
                }}
                aria-label={`Select channel ${idx + 1}: ${ch.title}`}
                className={`cursor-pointer rounded-xl border-2 border-wine py-1.5 font-display text-xs font-extrabold transition disabled:opacity-40 ${
                  i === idx && on
                    ? "bg-maroon text-cream"
                    : "bg-paper text-wine hover:bg-marigold"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 place-items-center gap-3">
            <button type="button" className={btn} onClick={prev} disabled={!on} aria-label="Previous channel">
              ⏮
            </button>
            <button
              type="button"
              className={btn}
              onClick={() => {
                chirp(580);
                setPlaying((p) => !p);
              }}
              disabled={!on}
              aria-label={playing ? "Pause channel" : "Play channel"}
            >
              {playing ? "❚❚" : "▶"}
            </button>
            <button type="button" className={btn} onClick={next} disabled={!on} aria-label="Next channel">
              ⏭
            </button>
            <button
              type="button"
              className={btn}
              onClick={() => {
                chirp(700);
                setVol((v) => Math.min(10, v + 1));
              }}
              disabled={!on}
              aria-label="Volume up"
            >
              +
            </button>
            <button
              type="button"
              className={btn}
              onClick={() => {
                chirp(420);
                setVol((v) => Math.max(0, v - 1));
              }}
              disabled={!on}
              aria-label="Volume down"
            >
              −
            </button>
            <button
              type="button"
              className={`${btn} !bg-[#e0531f] !text-white`}
              onClick={() => {
                chirp(300);
                setOn((p) => !p);
              }}
              aria-label={on ? "Turn TV off" : "Turn TV on"}
            >
              ⏻
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Vibe Coding Experiment Modal */}
      <ModalDialog open={labOpen} onClose={() => setLabOpen(false)} titleId="vibe-lab-title">
        <div className="space-y-5">
          <div>
            <span className="rounded-full border-2 border-wine bg-marigold px-3 py-1 text-xs font-extrabold text-wine">
              {c.number} • {c.tag}
            </span>
            <h1 id="vibe-lab-title" className="mt-3 font-display text-2xl font-extrabold text-maroon sm:text-3xl">
              {c.title}
            </h1>
          </div>

          <div className="aspect-[16/10] overflow-hidden rounded-2xl border-2 border-wine bg-[#120709] shadow-[5px_5px_0_var(--color-wine)]">
            <TVCanvas scene={c.scene} playing={playing} vol={vol} />
          </div>

          <p className="text-sm leading-relaxed text-wine/85 sm:text-base">{c.details}</p>

          <ul className="flex flex-wrap gap-2">
            {c.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-wine bg-cream px-3 py-1 text-xs font-bold text-maroon"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap justify-between gap-2 border-t-2 border-wine/15 pt-4">
            <button
              type="button"
              onClick={prev}
              className="cursor-pointer rounded-full border-2 border-wine bg-cream px-4 py-2 text-sm font-bold text-wine hover:bg-marigold"
            >
              ← Prev channel
            </button>
            <button
              type="button"
              onClick={next}
              className="cursor-pointer rounded-full border-2 border-wine bg-maroon px-4 py-2 text-sm font-bold text-cream hover:bg-wine"
            >
              Next channel →
            </button>
          </div>
        </div>
      </ModalDialog>
    </section>
  );
}
