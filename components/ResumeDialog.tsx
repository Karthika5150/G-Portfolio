"use client";

import { experiences, profile, resumeData, works } from "@/data/content";
import ModalDialog from "./ModalDialog";

export default function ResumeDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <ModalDialog open={open} onClose={onClose} titleId="resume-dialog-title">
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-wine/15 pb-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-leaf">
              Curriculum Vitae
            </p>
            <h1 id="resume-dialog-title" className="mt-1 font-display text-3xl font-extrabold text-maroon">
              {profile.name}
            </h1>
            <p className="text-sm font-bold text-wine/80">
              {profile.role} • {profile.location}
            </p>
            <p className="mt-1 text-xs font-semibold text-wine/70">
              {profile.email} • {profile.phone}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print cursor-pointer rounded-full border-2 border-wine bg-marigold px-4 py-2 text-xs font-extrabold text-wine shadow-[3px_3px_0_var(--color-wine)] transition hover:bg-maroon hover:text-cream"
          >
            Print / Save PDF
          </button>
        </div>

        <p className="rounded-2xl border border-wine/20 bg-cream/80 p-4 text-sm leading-relaxed text-wine/90">
          {resumeData.summary}
        </p>

        <div>
          <h2 className="font-display text-lg font-extrabold text-maroon">Experience</h2>
          <div className="mt-3 space-y-3">
            {experiences.map((exp) => (
              <div key={exp.company} className="rounded-xl border border-wine/20 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display font-extrabold text-maroon">
                    {exp.role} — {exp.company}
                  </h3>
                  <span className="text-xs font-bold text-wine/65">{exp.period}</span>
                </div>
                <p className="mt-1.5 text-sm text-wine/80">{exp.highlight}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-wine/20 bg-cream/60 p-4">
            <h2 className="font-display text-base font-extrabold text-maroon">Core Skills</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-wine/85">
              {resumeData.skills.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-wine/20 bg-cream/60 p-4">
              <h2 className="font-display text-base font-extrabold text-maroon">Education</h2>
              <p className="mt-1.5 text-sm font-bold text-wine">{resumeData.education.degree}</p>
              <p className="text-xs font-semibold text-wine/70">{resumeData.education.school}</p>
            </div>
            <div className="rounded-xl border border-wine/20 bg-cream/60 p-4">
              <h2 className="font-display text-base font-extrabold text-maroon">Certifications</h2>
              <ul className="mt-1.5 space-y-1 text-xs font-medium text-wine/80">
                {resumeData.certifications.map((cert) => (
                  <li key={cert}>• {cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-display text-base font-extrabold text-maroon">Selected Shipped Work</h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {works.map((w) => (
              <li key={w.id} className="rounded-xl border border-wine/20 bg-white p-3 text-xs">
                <p className="font-bold text-maroon">{w.subtitle}</p>
                <p className="mt-0.5 text-wine/75">{w.metrics[0]?.value} — {w.metrics[0]?.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ModalDialog>
  );
}
