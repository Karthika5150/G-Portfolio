"use client";

import { useState } from "react";
import TopToran from "./TopToran";
import Header from "./Header";
import Hero from "./Hero";
import Works from "./Works";
import About from "./About";
import Impact from "./Impact";
import VibeTV from "./VibeTV";
import Posts from "./Posts";
import Footer from "./Footer";
import ResumeDialog from "./ResumeDialog";
import ContactDialog from "./ContactDialog";

export default function PortfolioShell() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <TopToran />
      <Header onOpenResume={() => setResumeOpen(true)} />
      <main>
        <Hero onOpenContact={() => setContactOpen(true)} />
        <Works />
        <About onOpenResume={() => setResumeOpen(true)} />
        <Impact />
        <VibeTV />
        <Posts />
      </main>
      <Footer
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
