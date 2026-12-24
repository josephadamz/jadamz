"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { href: "/work/motion", label: "Motion" },
  { href: "/work/social", label: "Social" },
  { href: "/work/advertising", label: "Advertising" },
  { href: "/work/california-psychics", label: "Case Study" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#1C1B19]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 md:px-12">
          <Link
            href="/"
            className="shrink-0 font-serif text-[20px] tracking-[0.14em] text-[#C7FF7A] transition-[letter-spacing] duration-300 hover:tracking-[0.18em]"
          >
            ADAMZ
          </Link>
          <nav className="hidden items-center gap-4 lg:gap-6 md:flex" aria-label="Primary">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap text-[13px] font-medium lg:text-[14px] ${
                    active ? "text-[#F5F5F3]" : "text-[#A3A19C] hover:text-[#F5F5F3]"
                  }`}
                >
                  {item.label}
                  {active ? <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#C7FF7A]" /> : null}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setMenu(true)}
          >
            <span className="flex w-[18px] flex-col gap-[5px]">
              <span className="h-px w-full bg-[#F5F5F3]" />
              <span className="h-px w-full bg-[#F5F5F3]" />
            </span>
          </button>
        </div>
      </header>
      {menu ? (
        <div className="fixed inset-0 z-[60] bg-[#141311] px-6 pt-6 md:hidden">
          <div className="flex justify-between">
            <span className="font-serif tracking-[0.14em] text-[#C7FF7A]">ADAMZ</span>
            <button type="button" className="text-3xl" onClick={() => setMenu(false)} aria-label="Close menu">
              ×
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-5 text-[28px]">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenu(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}
