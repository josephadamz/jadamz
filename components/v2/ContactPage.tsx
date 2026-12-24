"use client";

import { CONTACT, COPY } from "@/content/site";
import { useContactDrawer } from "./ContactDrawer";

export function ContactPage() {
  const { setOpen } = useContactDrawer();
  return (
    <div className="mx-auto w-full max-w-[760px] px-5 py-16 sm:px-8">
      <h1 className="font-serif text-[clamp(2rem,1.5rem+2vw,3.5rem)]">
        I&apos;M <span className="italic text-[#C7FF7A]">ALWAYS</span> AVAILABLE.
      </h1>
      <p className="mt-3 font-serif italic text-[#A3A19C]">{COPY.contactSub}</p>
      <p className="mt-8 text-[22px]">{CONTACT.email}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={CONTACT.mailto} className="inline-flex h-10 items-center rounded-full border border-white/16 px-5 text-sm">
          Send email ↗
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 items-center rounded-full border border-white/16 px-5 text-sm"
        >
          Open contact drawer
        </button>
      </div>
      <div className="mt-8 flex gap-5 text-sm text-[#A3A19C]">
        <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
          Instagram ↗
        </a>
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
      </div>
    </div>
  );
}
