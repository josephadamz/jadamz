"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { LoopVideo } from "@/components/shared/LoopVideo";
import { COPY, V2_REEL } from "@/content/site";

export function HeroReel() {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const rawX = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const x = useSpring(rawX, { stiffness: 80, damping: 24 });

  return (
    <section ref={heroRef} className="relative overflow-hidden pt-12 md:pt-16">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 sm:px-8 md:grid-cols-12 md:px-12">
        <div className="md:col-span-8">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C7FF7A] opacity-50 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C7FF7A]" />
            </span>
            Available for select projects
          </p>
          <h1 className="mt-8 max-w-3xl text-[clamp(2.5rem,1.6rem+3.6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] max-md:text-[40px]">
            I&apos;M A <span className="font-serif italic text-[#C7FF7A]">DIVERSE</span> CREATIVE WHO EMBRACES
            VERSATILITY.
          </h1>
          <p className="mt-5 font-serif text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] italic text-[#A3A19C]">
            {COPY.heroSub}
          </p>
          <a
            href="#work"
            className="mt-8 inline-flex h-10 items-center rounded-full border border-white/16 px-5 text-sm"
          >
            View work ↓
          </a>
        </div>
        <div className="border-t border-white/8 pt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C] md:col-span-4 md:self-end">
          <p>JOSEPH ADAMS</p>
          <p className="mt-2">GRAPHIC & MOTION DESIGNER</p>
          <p className="mt-2">MOTION · SOCIAL · ADVERTISING · EMAIL</p>
        </div>
      </div>

      <div className="mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <motion.div
          className={`flex w-max gap-4 px-5 ${reduced ? "overflow-x-auto" : ""}`}
          style={reduced ? undefined : { x }}
        >
          <ReelTrack />
          {!reduced ? <ReelTrack hidden /> : null}
        </motion.div>
      </div>
    </section>
  );
}

function ReelTrack({ hidden = false }: { hidden?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <div
      className={`flex gap-4 ${reduced ? "" : "animate-[marquee-left_60s_linear_infinite]"}`}
      aria-hidden={hidden}
    >
      {V2_REEL.map((item) => (
        <Link
          key={`${item.label}-${hidden ? "b" : "a"}`}
          href={item.href}
          className="group relative block h-[160px] w-[160px] shrink-0 overflow-hidden rounded-[20px] border border-white/8 bg-[#1C1B19] md:h-[220px] md:w-[220px]"
        >
          {item.kind === "loop" ? (
            <LoopVideo name={item.name} label={item.label} className="h-full w-full" />
          ) : (
            <Image src={item.src} alt={item.alt} fill sizes="220px" className="object-cover" />
          )}
          <span className="absolute inset-x-2 bottom-2 translate-y-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F5F5F3] opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
}
