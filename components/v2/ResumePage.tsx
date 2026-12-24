"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { APPLICATIONS, CONTACT, COPY, EDUCATION, EXPERIENCE, TOOL_FILTERS } from "@/content/site";

const FILTERS = ["ALL", "MOTION", "DESIGN", "AI"] as const;

export function ResumePage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("ALL");
  const [copied, setCopied] = useState(false);
  const tools = TOOL_FILTERS[filter];

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = CONTACT.mailto;
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 md:px-12">
      <div className="flex flex-col gap-5 pt-12 md:flex-row md:items-end md:justify-between md:pt-16">
        <div>
          <h1 className="text-[clamp(2rem,1.5rem+2vw,3.5rem)] font-medium tracking-[-0.025em]">Resume</h1>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">
            JOSEPH ADAMS · GRAPHIC & MOTION DESIGNER
          </p>
        </div>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex h-10 items-center rounded-full border border-white/16 px-5 text-sm"
        >
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>

      <section className="mt-14 max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">About Me</p>
        <p className="mt-4 text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] leading-[1.65]">{COPY.about}</p>
      </section>

      <section className="mt-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">Professional Experience</p>
        <div className="relative mt-8 space-y-12 border-l border-white/8 pl-8">
          {EXPERIENCE.map((job) => (
            <article key={job.company} className="relative">
              <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-[#C7FF7A]" />
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6D68]">{job.dates}</p>
              <h2 className="mt-2 text-[22px] font-semibold">{job.companyName}</h2>
              <p className="mt-1 font-serif italic text-[#A3A19C]">{job.role}</p>
              <ul className="mt-4 space-y-3 text-[15px] leading-[1.65] text-[#D6D4CF]">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">Educational Background</p>
        <div className="relative mt-8 border-l border-white/8 pl-8">
          <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-[#C7FF7A]" />
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6D68]">{EDUCATION.dates}</p>
          <h2 className="mt-2 text-[22px] font-semibold">{EDUCATION.schoolName}</h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-[1.65] text-[#D6D4CF]">
            {EDUCATION.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">Applications</p>
        <div className="mt-5 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[0.08em]">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`relative pb-1 ${filter === item ? "text-[#C7FF7A]" : "text-[#A3A19C]"}`}
            >
              {item}
              {filter === item ? (
                <motion.span layoutId="tool-filter" className="absolute inset-x-0 -bottom-0.5 h-px bg-[#C7FF7A]" />
              ) : null}
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <AnimatePresence>
            {APPLICATIONS.filter((item) => (tools as readonly string[]).includes(item)).map((item) => (
              <motion.span
                key={item}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex h-8 items-center rounded-full border border-white/8 px-3.5 text-[13px] text-[#A3A19C]"
              >
                {item}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
