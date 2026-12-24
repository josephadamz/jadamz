"use client";

import Link from "next/link";
import { CONTACT, COPY } from "@/content/site";
import { useContactDrawer } from "./ContactDrawer";

export function Footer() {
  const { setOpen } = useContactDrawer();
  return (
    <footer className="border-t border-white/8 py-10">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-5 px-5 text-center sm:px-8 md:flex-row md:justify-between md:px-12 md:text-left">
        <Link href="/" className="font-serif text-[20px] tracking-[0.14em] text-[#C7FF7A]">
          ADAMZ
        </Link>
        <div className="flex flex-wrap justify-center gap-5 text-sm text-[#A3A19C]">
          <button type="button" onClick={() => setOpen(true)} className="hover:text-[#F5F5F3]">
            Contact
          </button>
          <a href={CONTACT.mailto} className="hover:text-[#F5F5F3]">
            {CONTACT.email}
          </a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F6D68]">
        {COPY.sideLabel}
      </p>
    </footer>
  );
}
