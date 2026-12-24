"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Slide = { src: string; alt: string; width: number; height: number };

type SlideshowProps = {
  slides: Slide[];
  variant?: "v1" | "v2";
  onOpen?: (index: number) => void;
};

export function Slideshow({ slides, variant = "v1", onOpen }: SlideshowProps) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const radius = variant === "v2" ? "rounded-[20px]" : "rounded-2xl";

  const go = useCallback(
    (dir: number) => {
      setIndex((current) => (current + dir + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    node.addEventListener("keydown", onKey);
    return () => node.removeEventListener("keydown", onKey);
  }, [go]);

  if (slides.length === 1) {
    const slide = slides[0];
    return (
      <button
        type="button"
        className={`relative block aspect-[4/5] w-full overflow-hidden border border-white/8 bg-[#232220] ${radius}`}
        onClick={() => onOpen?.(0)}
      >
        <Image
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-contain"
        />
      </button>
    );
  }

  return (
    <div
      ref={frameRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Project graphics"
      className={`relative aspect-[4/5] w-full overflow-hidden border border-white/8 bg-[#232220] ${radius}`}
      onTouchStart={(event) => {
        startX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (startX.current == null) return;
        const delta = event.changedTouches[0].clientX - startX.current;
        if (delta > 40) go(-1);
        if (delta < -40) go(1);
        startX.current = null;
      }}
    >
      {slides.map((slide, i) => (
        <button
          key={slide.src}
          type="button"
          className={`absolute inset-0 transition-opacity duration-250 ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
          onClick={() => onOpen?.(i)}
          aria-hidden={i !== index}
          tabIndex={i === index ? 0 : -1}
        >
          {i === 0 || Math.abs(i - index) <= 1 ? (
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover"
            />
          ) : null}
        </button>
      ))}
      <button
        type="button"
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white md:opacity-0 md:hover:opacity-100 md:group-hover:opacity-100 [.group:hover_&]:opacity-100"
        onClick={() => go(-1)}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next slide"
        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white"
        onClick={() => go(1)}
      >
        ›
      </button>
      <div className="absolute bottom-3 right-3 font-mono text-[12px] text-[#A3A19C]">
        {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
      </div>
      {variant === "v2" ? (
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
          <div
            className="h-full bg-[#C7FF7A] transition-[width] duration-200"
            style={{ width: `${((index + 1) / slides.length) * 100}%` }}
          />
        </div>
      ) : null}
    </div>
  );
}
