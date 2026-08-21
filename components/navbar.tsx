"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CTAButton } from "./buttons";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open ? "border-b border-[#eadfd4] bg-white/88 shadow-2xl shadow-[#6b4a3a]/10 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10" aria-label="Main navigation">
        <Link href="/" className="group flex items-center" aria-label="Binita Bhatta home" onClick={() => setOpen(false)}>
          <Image
            src="/aiallymarket-logo.png"
            alt="AiallyMarket logo"
            width={300}
            height={72}
            priority
            className="h-12 w-auto object-contain transition group-hover:scale-105 md:h-14"
          />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition hover:text-cyan ${
                pathname === link.href ? "text-cyan" : "text-[#2f1b13]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <CTAButton href="/contact">Book a Consultation</CTAButton>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d9c7bb] text-[#2b160f] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-[#eadfd4] bg-white/95 px-6 pb-6 pt-3 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3 py-3 text-sm font-medium ${
                  pathname === link.href ? "bg-cyan/10 text-cyan" : "text-[#2f1b13] hover:bg-[#f3ebe4]"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <CTAButton href="/contact" className="mt-3 w-full">
              Book a Consultation
            </CTAButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
