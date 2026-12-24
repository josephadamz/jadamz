"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { loopSources, type LightboxClip } from "@/content/site";

export type LightboxImage = {
  src: string;
  alt: string;
};

type MediaLightboxProps = {
  open: boolean;
  title: string;
  tools?: string;
  clips?: LightboxClip[];
  images?: LightboxImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  external?: { href: string; label: string };
  fit?: "contain" | "scroll";
};

export function MediaLightbox({
  open,
  title,
  tools,
  clips = [],
  images = [],
  index,
  onIndexChange,
  onClose,
  external,
  fit = "contain",
}: MediaLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const total = clips.length + images.length;
  const safeIndex = total === 0 ? 0 : ((index % total) + total) % total;
  const clip = clips[safeIndex];
  const image = images[safeIndex - clips.length];

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const node = dialogRef.current;
    const focusables = () =>
      node?.querySelectorAll<HTMLElement>(
        'button, a[href], video, [tabindex]:not([tabindex="-1"])',
      ) ?? [];
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" && total > 1) onIndexChange((safeIndex + 1) % total);
      if (event.key === "ArrowLeft" && total > 1) onIndexChange((safeIndex - 1 + total) % total);
      if (event.key === "Tab" && node) {
        const items = Array.from(focusables());
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, onIndexChange, safeIndex, total]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [open, safeIndex]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[rgba(10,10,9,0.8)] p-0 backdrop-blur-sm md:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex h-full w-full flex-col overflow-hidden bg-[#232220] md:max-h-[92vh] md:max-w-[min(1100px,92vw)] md:rounded-2xl md:shadow-[0_24px_60px_rgba(0,0,0,0.35)] ${
          fit === "scroll" ? "md:h-[92vh]" : "md:h-auto"
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
          <div>
            <h2 id={titleId} className="text-base font-semibold text-[#F5F5F3]">
              {title}
            </h2>
            {tools ? <p className="text-[13px] text-[#A3A19C]">{tools}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-[#F5F5F3]"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="relative flex min-h-0 flex-1 bg-black/40">
          <div
            ref={scrollerRef}
            className={`flex min-h-0 flex-1 p-3 ${
              fit === "scroll" ? "items-start justify-center overflow-y-auto" : "items-center justify-center"
            }`}
          >
            {clip ? (
              <LightboxVideo name={clip.name} label={clip.label} />
            ) : image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image.src}
                alt={image.alt}
                className={
                  fit === "scroll"
                    ? "h-auto w-full max-w-[420px]"
                    : "max-h-[72vh] w-auto max-w-full object-contain"
                }
              />
            ) : null}
          </div>
          {total > 1 ? (
            <>
              <button
                type="button"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white"
                aria-label="Previous clip"
                onClick={() => onIndexChange((safeIndex - 1 + total) % total)}
              >
                ‹
              </button>
              <button
                type="button"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white"
                aria-label="Next clip"
                onClick={() => onIndexChange((safeIndex + 1) % total)}
              >
                ›
              </button>
            </>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p className="text-[13px] text-[#A3A19C]">
            {total > 1 ? `${String(safeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}` : clip?.label}
          </p>
          {external ? (
            <a
              href={external.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full border border-white/16 px-5 text-sm text-[#F5F5F3]"
            >
              {external.label}
            </a>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function LightboxVideo({ name, label }: { name: LightboxClip["name"]; label: string }) {
  const sources = loopSources(name);
  return (
    <video
      key={name}
      className="max-h-[72vh] w-auto max-w-full"
      controls
      muted
      loop
      playsInline
      autoPlay
      poster={sources.poster}
      aria-label={label}
    >
      <source src={sources.webm} type="video/webm" />
      <source src={sources.mp4} type="video/mp4" />
    </video>
  );
}
