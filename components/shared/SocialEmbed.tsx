"use client";

import { useEffect, useRef, useState } from "react";

type SocialEmbedProps = {
  type: "instagram" | "x";
  src?: string;
  href: string;
  title: string;
  variant?: "v1" | "v2";
  previewSrc?: string;
};

export function SocialEmbed({
  type,
  src,
  href,
  title,
  variant = "v1",
  previewSrc,
}: SocialEmbedProps) {
  const [failed, setFailed] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);
  const isV2 = variant === "v2";

  useEffect(() => {
    if (type !== "x") return;
    const existing = document.querySelector('script[src="https://platform.twitter.com/widgets.js"]');
    const load = () => {
      const tw = (window as unknown as { twttr?: { widgets?: { load: (el?: HTMLElement) => void } } }).twttr;
      tw?.widgets?.load(hostRef.current ?? undefined);
    };
    if (existing) {
      load();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    script.onload = load;
    script.onerror = () => setFailed(true);
    document.body.appendChild(script);
  }, [type]);

  useEffect(() => {
    if (type !== "instagram" || !src) return;
    loadedRef.current = false;
    const timer = window.setTimeout(() => {
      if (!loadedRef.current) setFailed(true);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [type, src]);

  const fallbackLabel = type === "instagram" ? "View on Instagram ↗" : "View on X ↗";
  const showInstagramFallback = type === "instagram" && (failed || !src);
  const showXFallback = type === "x" && failed;

  if (isV2 && (showInstagramFallback || showXFallback)) {
    return (
      <div className="w-full max-w-[326px]">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[280px] flex-col overflow-hidden rounded-[20px] border border-white/8 bg-[#252420] transition-colors hover:bg-[#2A2926]"
        >
          {previewSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewSrc} alt="" className="h-40 w-full object-cover object-top opacity-90" />
          ) : (
            <div className="h-24 bg-[#1C1B19]" />
          )}
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">
                {type === "instagram" ? "Instagram" : "X"}
              </p>
              <p className="mt-3 font-mono text-[13px] leading-relaxed text-[#F5F5F3]">{title}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6D68]">
                Embed unavailable
              </p>
            </div>
            <span className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[#C7FF7A]">
              {fallbackLabel}
            </span>
          </div>
        </a>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[326px]">
      <div
        ref={hostRef}
        className={`overflow-hidden ${
          isV2
            ? "rounded-[20px] border border-white/8 bg-[#1C1B19]"
            : "rounded-2xl border border-white/8 bg-[#232220]"
        }`}
      >
        {type === "instagram" && src && !failed ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            className={`h-[540px] w-full min-w-0 max-w-full ${isV2 ? "bg-[#1C1B19]" : "bg-[#232220]"}`}
            onLoad={() => {
              loadedRef.current = true;
            }}
            onError={() => setFailed(true)}
          />
        ) : null}
        {type === "x" && !failed ? (
          <blockquote className="twitter-tweet" data-theme="dark">
            <a href={href}>{title}</a>
          </blockquote>
        ) : null}
        {failed || (type === "instagram" && !src) ? (
          <div className="p-5 text-sm text-[#A3A19C]">Embed unavailable.</div>
        ) : null}
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={
          isV2
            ? "mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C] underline-offset-4 hover:text-[#F5F5F3] hover:underline"
            : "mt-3 inline-block text-sm text-[#A3A19C] underline-offset-4 hover:text-[#F5F5F3] hover:underline"
        }
      >
        {fallbackLabel}
      </a>
    </div>
  );
}
