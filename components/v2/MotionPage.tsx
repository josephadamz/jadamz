"use client";

import { useState } from "react";
import { LoopVideo } from "@/components/shared/LoopVideo";
import { MediaLightbox } from "@/components/shared/MediaLightbox";
import { MOTION_PROJECTS, type MotionProject } from "@/content/site";
import { DisciplineHeader, NextDiscipline } from "./DisciplineChrome";

export function MotionPage() {
  const [active, setActive] = useState<{ project: MotionProject; index: number } | null>(null);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 md:px-12">
      <DisciplineHeader code="01" title="Motion" count="04 PROJECTS" />
      <div className="mt-12 space-y-20">
        {MOTION_PROJECTS.map((project) => (
          <article key={project.id} className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4 md:sticky md:top-24 md:self-start">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C7FF7A]">{project.index}</p>
              <h2 className="mt-3 text-[28px] font-medium">{project.title}</h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{project.tools}</p>
              <div className="mt-5 flex flex-col items-start gap-3">
                <button
                  type="button"
                  className="inline-flex h-10 items-center rounded-full border border-white/16 px-5 text-sm"
                  onClick={() => setActive({ project, index: 0 })}
                >
                  View loop
                </button>
                {project.fullVideo ? (
                  <a
                    href={project.fullVideo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#A3A19C] hover:text-[#F5F5F3]"
                  >
                    {project.fullVideo.label}
                  </a>
                ) : null}
              </div>
            </div>
            <div
              className={`grid gap-4 md:col-span-8 ${
                project.clips.length === 4 ? "grid-cols-2" : project.clips.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {project.clips.map((clip, index) => (
                <button
                  key={clip.name}
                  type="button"
                  className="overflow-hidden rounded-[20px] border border-white/8"
                  onClick={() => setActive({ project, index })}
                >
                  <LoopVideo name={clip.name} label={clip.label} className="aspect-square w-full" />
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
      <NextDiscipline href="/work/social" label="02 Social" />
      <MediaLightbox
        open={Boolean(active)}
        title={active?.project.title ?? ""}
        tools={active?.project.tools}
        clips={active?.project.clips}
        index={active?.index ?? 0}
        onIndexChange={(index) => setActive((current) => (current ? { ...current, index } : current))}
        onClose={() => setActive(null)}
        external={
          active?.project.fullVideo
            ? { href: active.project.fullVideo.href, label: active.project.fullVideo.label }
            : undefined
        }
      />
    </div>
  );
}
