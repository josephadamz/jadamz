import { Marquee } from "@/components/shared/Marquee";
import { HeroReel } from "@/components/v2/HeroReel";
import { SideLabel } from "@/components/v2/SideLabel";
import { WorkIndex } from "@/components/v2/WorkIndex";
import { COPY, META, SPECIALTIES } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: META.home.title,
  description: META.home.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <SideLabel text={COPY.sideLabel} />
      <HeroReel />
      <WorkIndex />
      <section className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-8 md:px-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{COPY.specialize}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {SPECIALTIES.map((item) => (
            <span
              key={item}
              className="inline-flex h-8 items-center rounded-full border border-white/8 px-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]"
            >
              {item}
            </span>
          ))}
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">{COPY.trusted}</p>
          <p className="mt-2 font-serif italic text-[#A3A19C]">{COPY.trustedSub}</p>
        </div>
        <div className="mt-10">
          <Marquee variant="v2" />
        </div>
      </section>
    </>
  );
}
