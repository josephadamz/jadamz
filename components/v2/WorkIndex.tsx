"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LoopVideo } from "@/components/shared/LoopVideo";
import { loopPoster, loopSources, V2_WORK_INDEX } from "@/content/site";

type WorkRow = (typeof V2_WORK_INDEX)[number];

export function WorkIndex() {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 24, y: 88 });
  const hoverRef = useRef<string | null>(null);
  const hoverEl = useRef<HTMLElement | null>(null);

  const preview = V2_WORK_INDEX.find((row) => row.slug === hovered) ?? null;

  useEffect(() => {
    for (const row of V2_WORK_INDEX) {
      const poster = new window.Image();
      poster.src = row.preview.kind === "loop" ? loopPoster(row.preview.name) : row.preview.src;
      if (row.preview.kind === "loop") {
        const sources = loopSources(row.preview.name);
        const video = document.createElement("video");
        video.preload = "auto";
        video.muted = true;
        video.src = sources.webm;
      }
    }
  }, []);

  function setHover(slug: string | null) {
    hoverRef.current = slug;
    setHovered(slug);
  }

  function previewSize(kind: "loop" | "image") {
    return kind === "image" ? { width: 440, height: 280 } : { width: 320, height: 400 };
  }

  function placePreview(kind: "loop" | "image", rowEl: HTMLElement | null, clientY: number) {
    const { width, height } = previewSize(kind);
    const margin = 16;
    const headerClearance = 80;
    const titleRect = rowEl?.querySelector<HTMLElement>("[data-work-title]")?.getBoundingClientRect();
    const rowRect = rowEl?.getBoundingClientRect();
    const maxX = window.innerWidth - width - margin;
    const maxY = window.innerHeight - height - margin;

    let x = maxX;
    let y = Math.min(Math.max(clientY - height / 2, headerClearance), maxY);

    if (titleRect && rowRect) {
      const besideTitle = titleRect.right + 20;
      if (besideTitle + width <= window.innerWidth - margin) {
        x = besideTitle;
        y = rowRect.top + rowRect.height / 2 - height / 2;
      } else {
        const below = rowRect.bottom + 12;
        const above = rowRect.top - height - 12;
        if (below <= maxY) y = below;
        else if (above >= headerClearance) y = above;
        else y = headerClearance;
        x = maxX;
      }
    }

    setPreviewPos({
      x: Math.min(Math.max(x, margin), maxX),
      y: Math.min(Math.max(y, headerClearance), maxY),
    });
  }

  return (
    <section id="work" className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 md:px-12 md:py-32">
      <div className="flex items-end justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">WORK</p>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6D68]">04 DISCIPLINES</p>
      </div>
      <div
        className="mt-6"
        onMouseMove={(event) => {
          const row = V2_WORK_INDEX.find((item) => item.slug === hoverRef.current);
          placePreview(row?.preview.kind ?? "loop", hoverEl.current, event.clientY);
        }}
        onPointerLeave={() => {
          hoverEl.current = null;
          setHover(null);
        }}
      >
        {V2_WORK_INDEX.map((row) => (
          <Link
            key={row.slug}
            href={row.href}
            onPointerEnter={(event) => {
              hoverEl.current = event.currentTarget;
              placePreview(row.preview.kind, event.currentTarget, event.clientY);
              setHover(row.slug);
            }}
            onFocus={(event) => {
              hoverEl.current = event.currentTarget;
              const box = event.currentTarget.getBoundingClientRect();
              placePreview(row.preview.kind, event.currentTarget, box.top + box.height / 2);
              setHover(row.slug);
            }}
            onBlur={() => {
              if (hoverRef.current === row.slug) setHover(null);
            }}
            className={`group block border-t border-white/8 py-5 last:border-b md:py-0 ${
              hovered && hovered !== row.slug ? "md:opacity-45" : ""
            }`}
          >
            <div className="hidden h-[112px] grid-cols-[64px_1fr_auto_32px] items-center rounded-xl px-3 transition-colors hover:bg-[#1C1B19] md:grid">
              <span className={`font-mono text-[11px] tracking-[0.08em] ${hovered === row.slug ? "text-[#C7FF7A]" : "text-[#6F6D68]"}`}>
                {row.num}
              </span>
              <span
                data-work-title=""
                className="text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] font-medium tracking-[-0.025em] transition-transform duration-200 group-hover:translate-x-2"
              >
                {row.title}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{row.meta}</span>
              <span className="text-right transition-transform duration-200 group-hover:rotate-45">↗</span>
            </div>
            <div className="md:hidden">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-[11px] text-[#6F6D68]">{row.num}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{row.meta}</p>
              </div>
              <h2 className="mt-2 text-[28px] font-medium">{row.title}</h2>
              <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-[20px] border border-white/8 bg-[#1C1B19]">
                {row.preview.kind === "loop" ? (
                  <LoopVideo name={row.preview.name} label={row.title} className="h-full w-full" />
                ) : (
                  <Image src={row.preview.src} alt={row.preview.alt} fill sizes="100vw" className="object-contain p-4" />
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {!reduced ? (
        <AnimatePresence>
          {preview ? (
            <motion.div
              key="work-preview-shell"
              aria-hidden="true"
              className="pointer-events-none fixed z-40 hidden overflow-hidden rounded-[20px] border border-white/8 bg-[#1C1B19] shadow-[0_30px_80px_rgba(0,0,0,0.45)] md:block"
              style={{
                left: previewPos.x,
                top: previewPos.y,
                width: previewSize(preview.preview.kind).width,
                height: previewSize(preview.preview.kind).height,
              }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
            >
              <WorkPreview row={preview} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      ) : null}
    </section>
  );
}

function WorkPreview({ row }: { row: WorkRow }) {
  return (
    <div className="relative h-full w-full bg-[#1C1B19]">
      {row.preview.kind === "loop" ? (
        <>
          {/* Poster is keyed to the hovered row so a previous loop never flashes. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={`${row.slug}-poster`}
            src={loopPoster(row.preview.name)}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <LoopVideo
            key={row.preview.name}
            name={row.preview.name}
            label={row.title}
            eager
            className="absolute inset-0 h-full w-full"
          />
        </>
      ) : (
        <Image
          key={row.preview.src}
          src={row.preview.src}
          alt=""
          fill
          sizes="440px"
          className="object-contain p-4"
        />
      )}
    </div>
  );
}
