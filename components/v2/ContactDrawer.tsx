"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { CONTACT, COPY } from "@/content/site";

type ContactContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

export function useContactDrawer() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContactDrawer must be used within ContactProvider");
  return ctx;
}

export function ContactProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ open, setOpen }), [open]);
  return (
    <ContactContext.Provider value={value}>
      {children}
      <ContactDrawer open={open} onClose={() => setOpen(false)} />
    </ContactContext.Provider>
  );
}

function ContactDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setToast(true);
      window.setTimeout(() => setCopied(false), 2000);
      window.setTimeout(() => setToast(false), 2000);
    } catch {
      window.location.href = CONTACT.mailto;
    }
  }

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-[75] bg-[rgba(10,10,9,0.6)] backdrop-blur-sm" onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Contact"
        className="fixed inset-x-0 bottom-0 z-[76] max-h-[88vh] overflow-y-auto rounded-t-[24px] border-t border-white/8 bg-[#1C1B19] p-6 md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[min(480px,100vw)] md:rounded-none md:rounded-l-[24px] md:border-l md:border-t-0 md:p-8"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-serif text-[32px] leading-[1.05]">
              I&apos;M <span className="italic text-[#C7FF7A]">ALWAYS</span> AVAILABLE.
            </h2>
            <p className="mt-2 font-serif italic text-[#A3A19C]">{COPY.contactSub}</p>
          </div>
          <button type="button" className="text-2xl" aria-label="Close contact" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="mt-10">
          <p className="text-[22px]">{CONTACT.email}</p>
          <button
            type="button"
            onClick={copyEmail}
            className="mt-3 inline-flex h-10 items-center rounded-full border border-white/16 px-5 text-sm"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
        <div className="mt-8 flex flex-col gap-3 text-sm">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#C7FF7A]">
            Instagram ↗
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#C7FF7A]">
            LinkedIn ↗
          </a>
          <a href={CONTACT.mailto} className="hover:text-[#C7FF7A]">
            Send email ↗
          </a>
        </div>
      </aside>
      {toast ? (
        <div
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-white/8 bg-[#252420] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em]"
        >
          EMAIL COPIED
        </div>
      ) : null}
    </>
  );
}
