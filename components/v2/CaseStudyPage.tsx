"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CaseStudyLightBand, CaseStudyOverview } from "@/components/shared/CaseStudyNarrative";
import { CASE_STUDY, COPY } from "@/content/site";
import { useContactDrawer } from "./ContactDrawer";

export function CaseStudyPage() {
  const reduced = useReducedMotion();
  const { setOpen } = useContactDrawer();

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 md:px-12">
      <section className="pt-12 md:pt-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">
          04 / CASE STUDY · LIFECYCLE EMAIL
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.25rem,1.6rem+2.6vw,4rem)] leading-[1.05] tracking-[-0.01em]">
          {CASE_STUDY.titleLines[0]}
          <br />
          {CASE_STUDY.titleLines[1]}
        </h1>
        <p className="mt-5 max-w-[65ch] text-[clamp(1.0625rem,1rem+0.4vw,1.25rem)] leading-[1.55]">
          {COPY.caseIntro}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {CASE_STUDY.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex h-8 items-center rounded-full border border-white/8 px-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]"
            >
              {tag}
            </span>
          ))}
        </div>
        <motion.div
          className="mt-10"
          initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 24 }}
        >
          <Image
            src="/__cursor/assets/media/casestudy/casestudy-hero-email-mockups.png"
            alt="California Psychics email mockups"
            width={1802}
            height={1080}
            className="h-auto w-full"
            preload
          />
        </motion.div>
      </section>

      <CaseStudyOverview />
      <CaseStudyLightBand />

      <div className="mt-16">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 items-center rounded-full border border-white/16 px-5 text-sm"
        >
          Contact
        </button>
      </div>
    </div>
  );
}
