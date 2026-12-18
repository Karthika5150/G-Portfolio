"use client";

import { useState } from "react";
import { profile } from "@/data/content";
import ModalDialog from "./ModalDialog";

export default function ContactDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Product / UI-UX Design");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const resetAndClose = () => {
    setSent(false);
    onClose();
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[${topic}] Hello from ${name || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

  return (
    <ModalDialog open={open} onClose={resetAndClose} titleId="contact-dialog-title" maxWidthClass="max-w-xl">
      <div className="space-y-5">
        <div>
          <span className="rounded-full border-2 border-wine bg-marigold px-3 py-1 text-xs font-extrabold text-wine">
            Say Hello ✿
          </span>
          <h1 id="contact-dialog-title" className="mt-3 font-display text-2xl font-extrabold text-maroon sm:text-3xl">
            Let&apos;s build something memorable
          </h1>
          <p className="mt-1 text-sm text-wine/75">
            Send a quick project note or open your email app pre-filled.
          </p>
        </div>

        {sent ? (
          <div className="space-y-4 rounded-2xl border-2 border-wine bg-cream p-5 text-center">
            <p className="font-display text-xl font-extrabold text-leaf">
              Message drafted cleanly!
            </p>
            <p className="text-sm text-wine/85">
              Click below to launch your mail client with your message pre-filled, or message directly on WhatsApp.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={mailtoHref}
                className="rounded-full border-2 border-wine bg-maroon px-5 py-2.5 text-sm font-bold text-cream shadow-[3px_3px_0_var(--color-wine)] hover:bg-wine"
              >
                Open Mail App →
              </a>
              <a
                href={`https://wa.me/${profile.phoneRaw}?text=${encodeURIComponent(
                  `Hi ${profile.firstName}, I'm ${name || "visiting your portfolio"} (${topic}): ${message}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-wine bg-leaf px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_var(--color-wine)]"
              >
                Send on WhatsApp ↗
              </a>
            </div>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="cursor-pointer text-xs font-bold text-maroon underline"
            >
              Edit message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-bold text-wine">
                Your Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Karthik / Priya"
                  className="mt-1.5 w-full rounded-xl border-2 border-wine bg-white px-3.5 py-2.5 text-sm font-medium text-wine placeholder:text-wine/40"
                />
              </label>

              <label className="block text-sm font-bold text-wine">
                Email Address
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl border-2 border-wine bg-white px-3.5 py-2.5 text-sm font-medium text-wine placeholder:text-wine/40"
                />
              </label>
            </div>

            <label className="block text-sm font-bold text-wine">
              What are we building?
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-2 border-wine bg-white px-3.5 py-2.5 text-sm font-semibold text-wine"
              >
                <option>Product / UI-UX Design</option>
                <option>Design System &amp; SaaS Revamp</option>
                <option>Vibe Coding / Interactive Frontend</option>
                <option>Full-time Role / Consulting</option>
              </select>
            </label>

            <label className="block text-sm font-bold text-wine">
              Project Notes
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me briefly about your product, timeline, or idea..."
                className="mt-1.5 w-full rounded-xl border-2 border-wine bg-white px-3.5 py-2.5 text-sm font-medium text-wine placeholder:text-wine/40"
              />
            </label>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full border-2 border-wine bg-maroon px-6 py-3 font-display text-base font-extrabold text-cream shadow-[4px_4px_0_var(--color-wine)] transition hover:bg-wine"
            >
              Prepare &amp; Send Message →
            </button>
          </form>
        )}
      </div>
    </ModalDialog>
  );
}
