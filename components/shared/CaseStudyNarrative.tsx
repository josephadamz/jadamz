"use client";

import Image from "next/image";
import { useState } from "react";
import { MediaLightbox } from "@/components/shared/MediaLightbox";
import { CASE_STUDY } from "@/content/site";

const CHALLENGE_ICON = "/__cursor/assets/media/casestudy/casestudy-icon-challenge-mountain-flag.svg";
const AUDIENCE_ICON = "/__cursor/assets/media/casestudy/casestudy-icon-audience-people.svg";

export function CaseStudyOverview() {
  return (
    <section className="py-16 md:py-20">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">01 · Overview</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <OverviewCard icon={CHALLENGE_ICON} label={CASE_STUDY.challenge.label} value={CASE_STUDY.challenge.value} />
        <OverviewCard
          icon={AUDIENCE_ICON}
          label={CASE_STUDY.audience.label}
          value={CASE_STUDY.audience.value}
          subtitle={CASE_STUDY.audience.subtitle}
        />
      </div>
    </section>
  );
}

export function CaseStudyLightBand() {
  const [emailIndex, setEmailIndex] = useState<number | null>(null);

  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 bg-[#F4F2EC] text-[#1C1B19]">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-8 md:px-12 md:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6D68]">02 · The Problem → My Strategy</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <FlowCard title="The Problem" steps={CASE_STUDY.problem} />
          <FlowCard title="My Strategy" steps={CASE_STUDY.strategy} numbered />
        </div>

        <div className="mt-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6D68]">03 · The 3-Email Activation Series</p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,1.4rem+1.4vw,2.75rem)] leading-[1.1]">
            Email Journey
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CASE_STUDY.emails.map((item, index) => (
              <article key={item.badge} className="overflow-hidden rounded-[20px] border border-black/8 bg-white">
                <div className="flex items-center justify-between gap-3 border-b border-black/8 px-4 py-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#1C1B19]">{item.badge}</p>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#C7FF7A] px-2 font-mono text-[11px] text-[#1C1B19]">
                    {item.step}
                  </span>
                </div>
                <div className="email-fade-light relative h-[520px] overflow-hidden bg-white">
                  <div className="h-full overflow-y-auto">
                    <button
                      type="button"
                      className="block w-full text-left"
                      onClick={() => setEmailIndex(index)}
                      aria-label={`Expand ${item.badge}`}
                    >
                      <Image
                        src={item.src}
                        alt={item.badge}
                        width={item.width}
                        height={item.height}
                        className="h-auto w-full"
                      />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="w-full border-t border-black/8 px-4 py-3 text-left text-sm text-[#1C1B19] underline-offset-4 hover:underline"
                  onClick={() => setEmailIndex(index)}
                >
                  Expand
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      <MediaLightbox
        open={emailIndex !== null}
        title={emailIndex !== null ? CASE_STUDY.emails[emailIndex].badge : ""}
        images={CASE_STUDY.emails.map((item) => ({ src: item.src, alt: item.badge }))}
        index={emailIndex ?? 0}
        onIndexChange={setEmailIndex}
        onClose={() => setEmailIndex(null)}
        fit="scroll"
      />
    </section>
  );
}

function OverviewCard({
  icon,
  label,
  value,
  subtitle,
}: {
  icon: string;
  label: string;
  value: string;
  subtitle?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#232220] p-6">
      <LimeBadge src={icon} />
      <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A3A19C]">{label}</p>
      <p className="mt-2 text-lg font-medium leading-snug">{value}</p>
      {subtitle ? <p className="mt-2 text-sm text-[#A3A19C]">{subtitle}</p> : null}
    </div>
  );
}

function FlowCard({
  title,
  steps,
  numbered = false,
}: {
  title: string;
  steps: readonly { label: string; icon: string; step?: string; detail?: string; dropOff?: boolean }[];
  numbered?: boolean;
}) {
  return (
    <div className="rounded-[20px] bg-white p-6 shadow-[0_1px_0_rgba(28,27,25,0.04)] md:p-8">
      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#1C1B19]">{title}</p>
      <div className="mt-8 flex flex-col items-center gap-5 md:flex-row md:items-start md:justify-between">
        {steps.map((step, index) => (
          <div key={step.label} className="flex flex-col items-center gap-5 md:flex-row md:items-start">
            <div className="flex w-[140px] flex-col items-center text-center">
              <LimeBadge src={step.icon} />
              {numbered && step.step ? (
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6D68]">{step.step}</p>
              ) : null}
              <p className="mt-2 text-sm font-medium text-[#1C1B19]">{step.label}</p>
              {step.detail ? <p className="mt-1 text-xs leading-snug text-[#6F6D68]">{step.detail}</p> : null}
              {step.dropOff ? (
                <span className="mt-2 inline-flex rounded-full bg-[#F3D6D2] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#8C3A32]">
                  Drop-off
                </span>
              ) : null}
            </div>
            {index < steps.length - 1 ? (
              <span className="text-xl text-[#1C1B19] md:mt-5" aria-hidden="true">
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function LimeBadge({ src }: { src: string }) {
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C7FF7A] p-3">
      {/* Archived icons are black artwork; the lime badge keeps them high-contrast. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-full w-full object-contain" />
    </div>
  );
}
