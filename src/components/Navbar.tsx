"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/site/ui";

const LINKS = [
  { href: "/#built-in", label: "Features" },
  { href: "/#make-a-tool", label: "Make a tool" },
  { href: "/#sharing", label: "Sharing" },
  { href: "/pricing", label: "Pricing" },
  { href: "/support", label: "Support" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "bg-page/90 backdrop-blur-md" : "bg-transparent"}`}>
      <nav className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 lg:h-20 lg:px-0">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Bluto home">
          <Image src="/images/web/logo-mark.png" alt="" width={188} height={202} className="h-[26px] w-auto lg:h-[30px]" priority />
          <span className="text-[21px] font-bold tracking-[-0.02em] text-ink lg:text-[24px]">Bluto</span>
        </Link>
        <div className="hidden items-center gap-[34px] lg:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-[15px] font-medium text-ink2 transition hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>
        <Link href="/#get-bluto" className="hidden rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#2a2a2e] lg:inline-flex">
          Get the app
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </nav>
      {open && (
        <div className="border-t border-line px-5 pb-6 pt-2 lg:hidden">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-[17px] font-medium text-ink">
              {l.label}
            </Link>
          ))}
          <Link href="/#get-bluto" onClick={() => setOpen(false)} className="mt-3 flex justify-center rounded-full bg-ink px-5 py-3.5 text-[15px] font-semibold text-white">
            Get the app
          </Link>
        </div>
      )}
    </header>
  );
}
