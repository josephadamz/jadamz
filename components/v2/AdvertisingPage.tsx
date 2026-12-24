"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LoopVideo } from "@/components/shared/LoopVideo";
import { MediaLightbox } from "@/components/shared/MediaLightbox";
import { ADVERTISING_PROJECTS } from "@/content/site";
import { DisciplineHeader, NextDiscipline } from "./DisciplineChrome";

export function AdvertisingPage() {
  const [active, setActive] = useState<{
    title: string;
    tools: string;
    clips: { name: (typeof ADVERTISING_PROJECTS)[number]["clips"][number]["name"]; label: string }[];
    index: number;
  } | null>(null);

  const holiday = ADVERTISING_PROJECTS[0];
  const landing = ADVERTISING_PROJECTS[1];
  const icons = ADVERTISING_PROJECTS[2];

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 md:px-12">
      <DisciplineHeader code="03" title="Advertising" count="03 PROJECTS" />
      <div className="mt-12 space-y-20">
        <article className="grid items-center gap-8 md:grid-cols-2">
          <button
            type="button"
            className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-[20px] border border-white/8 bg-[#1C1B19] p-4"
            onClick={() => setActive({ title: holiday.title, tools: holiday.tools, clips: [...holiday.clips], index: 0 })}
          >
            <LoopVideo
              name={holiday.clips[0].name}
              label={holiday.clips[0].label}
              className="aspect-[500/641] w-full overflow-hidden rounded-[16px]"
            />
            <Image
              src="/__cursor/assets/media/advertising/advertising-click-to-redeem-button.png"
              alt=""
              width={531}
              height={162}
              className="pointer-events-none absolute bottom-[20%] left-1/2 w-[68%] -translate-x-1/2"
            />
          </button>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C7FF7A]">{holiday.index}</p>
            <h2 className="mt-3 text-[28px] font-medium">{holiday.title}</h2>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{holiday.tools}</p>
            <Link href="/work/california-psychics" className="mt-5 inline-block text-sm text-[#A3A19C] hover:text-[#F5F5F3]">
              See the California Psychics lifecycle case study →
            </Link>
          </div>
        </article>

        <article className="grid items-center gap-8 md:grid-cols-2">
          <div className="md:order-2">
            <button
              type="button"
              className="w-full overflow-hidden rounded-[20px] border border-white/8"
              onClick={() => setActive({ title: landing.title, tools: landing.tools, clips: [...landing.clips], index: 0 })}
            >
              <LoopVideo
                name={landing.clips[0].name}
                label={landing.clips[0].label}
                className="aspect-[760/540] w-full"
              />
            </button>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C7FF7A]">{landing.index}</p>
            <h2 className="mt-3 text-[28px] font-medium">{landing.title}</h2>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{landing.tools}</p>
          </div>
        </article>

        <article>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C7FF7A]">{icons.index}</p>
          <h2 className="mt-3 text-[28px] font-medium">{icons.title}</h2>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{icons.tools}</p>
          <div className="mt-6 grid max-w-[520px] grid-cols-2 gap-4">
            {icons.clips.map((clip, index) => (
              <button
                key={clip.name}
                type="button"
                className="overflow-hidden rounded-[20px] border border-white/8 bg-[#252420] p-3"
                onClick={() => setActive({ title: icons.title, tools: icons.tools, clips: [...icons.clips], index })}
              >
                <LoopVideo
                  name={clip.name}
                  label={clip.label}
                  className="aspect-square w-full overflow-hidden rounded-[14px]"
                />
              </button>
            ))}
          </div>
        </article>
      </div>
      <NextDiscipline href="/work/california-psychics" label="04 Case Study" />
      <MediaLightbox
        open={Boolean(active)}
        title={active?.title ?? ""}
        tools={active?.tools}
        clips={active?.clips}
        index={active?.index ?? 0}
        onIndexChange={(index) => setActive((current) => (current ? { ...current, index } : current))}
        onClose={() => setActive(null)}
      />
    </div>
  );
}
