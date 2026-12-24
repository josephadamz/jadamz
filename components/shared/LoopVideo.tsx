"use client";

import { useEffect, useRef, useState } from "react";
import { loopSources, type LoopName } from "@/content/site";

type LoopVideoProps = {
  name: LoopName;
  label: string;
  className?: string;
  videoClassName?: string;
  onClick?: () => void;
  eager?: boolean;
};

export function LoopVideo({
  name,
  label,
  className = "",
  videoClassName = "h-full w-full object-cover",
  onClick,
  eager = false,
}: LoopVideoProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(eager);
  const [inView, setInView] = useState(eager);
  const [reduced, setReduced] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const sources = loopSources(name);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (eager) return;
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setNear(entry.isIntersecting);
        setInView(entry.isIntersecting && entry.intersectionRatio > 0);
      },
      { rootMargin: "200px 0px", threshold: [0, 0.01, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [eager]);

  const shouldPlay = near && inView && (!reduced || manualPlay);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [shouldPlay, near]);

  const showPosterOnly = reduced && !manualPlay;

  return (
    <div
      ref={wrapRef}
      className={`relative overflow-hidden ${className}`}
      onClick={onClick}
    >
      {/* Poster always present so layout never flashes empty */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sources.poster}
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${showPosterOnly || !near ? "opacity-100" : "opacity-0"}`}
        aria-hidden="true"
      />
      {near ? (
        <video
          key={name}
          ref={videoRef}
          className={`${videoClassName} ${showPosterOnly ? "opacity-0" : "opacity-100"}`}
          muted
          loop
          playsInline
          preload={eager ? "auto" : "metadata"}
          poster={sources.poster}
          aria-label={label}
          autoPlay={!reduced}
        >
          <source src={sources.webm} type="video/webm" />
          <source src={sources.mp4} type="video/mp4" />
        </video>
      ) : null}
      {showPosterOnly ? (
        <button
          type="button"
          className="absolute inset-0 z-10 flex items-center justify-center"
          aria-label={`Play ${label}`}
          onClick={(event) => {
            event.stopPropagation();
            setManualPlay(true);
          }}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white">
            ▶
          </span>
        </button>
      ) : null}
    </div>
  );
}
