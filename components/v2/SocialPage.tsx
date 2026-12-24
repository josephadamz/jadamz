"use client";

import { useEffect, useState } from "react";
import { MediaLightbox } from "@/components/shared/MediaLightbox";
import { Slideshow } from "@/components/shared/Slideshow";
import { SocialEmbed } from "@/components/shared/SocialEmbed";
import { COPY, SOCIAL_PROJECTS } from "@/content/site";
import { DisciplineHeader, NextDiscipline } from "./DisciplineChrome";

export function SocialPage() {
  const [activeId, setActiveId] = useState(SOCIAL_PROJECTS[0].id);
  const [lightbox, setLightbox] = useState<{
    title: string;
    images: { src: string; alt: string }[];
    index: number;
  } | null>(null);

  useEffect(() => {
    const nodes = SOCIAL_PROJECTS.map((project) => document.getElementById(project.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { threshold: [0.3, 0.6] },
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 md:px-12">
      <DisciplineHeader code="02" title="Social" count="05 PROJECTS" />

      <div className="mt-12 grid gap-10 lg:grid-cols-[180px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-3 font-mono text-[11px] uppercase tracking-[0.08em]">
            {SOCIAL_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={`#${project.id}`}
                className={activeId === project.id ? "block text-[#C7FF7A]" : "block text-[#6F6D68]"}
              >
                {project.title}
              </a>
            ))}
          </div>
        </aside>
        <div className="space-y-20">
          {SOCIAL_PROJECTS.map((project) => (
            <article key={project.id} id={project.id} className="scroll-mt-24">
              <div className="grid items-start gap-8 md:grid-cols-2">
                <div>
                  <Slideshow
                    variant="v2"
                    slides={project.slides}
                    onOpen={(index) =>
                      setLightbox({
                        title: project.title,
                        images: project.slides.map((slide) => ({ src: slide.src, alt: slide.alt })),
                        index,
                      })
                    }
                  />
                  {project.id === "lbj-history" ? (
                    <p className="mt-3 font-serif italic text-[#C7FF7A]">{COPY.lebronCaption}</p>
                  ) : project.callout && project.calloutNear === "graphics" ? (
                    <p className="mt-3 font-serif italic text-[#C7FF7A]">{project.callout}</p>
                  ) : null}
                </div>
                <div className="rounded-[20px] border border-white/8 bg-[#1C1B19] p-4">
                  <SocialEmbed
                    type={project.embed.type}
                    src={project.embed.type === "instagram" ? project.embed.src : undefined}
                    href={project.embed.href}
                    title={project.title}
                    variant="v2"
                    previewSrc={project.slides[0]?.src}
                  />
                  {project.callout && project.calloutNear === "embed" && project.id !== "dunk" ? (
                    <p className="mt-3 font-serif italic text-[#C7FF7A]">{project.callout}</p>
                  ) : null}
                </div>
              </div>
              <div className="mt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C7FF7A]">{project.index}</p>
                <h2 className="mt-2 text-[22px] font-medium">{project.title}</h2>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{project.tool}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <NextDiscipline href="/work/advertising" label="03 Advertising" />
      <MediaLightbox
        open={Boolean(lightbox)}
        title={lightbox?.title ?? ""}
        images={lightbox?.images}
        index={lightbox?.index ?? 0}
        onIndexChange={(index) => setLightbox((current) => (current ? { ...current, index } : current))}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
