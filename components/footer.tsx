import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/constants";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/40 px-6 py-12 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="font-display text-2xl font-semibold text-white">
            {siteConfig.name}
          </Link>
          <p className="mt-4 max-w-md leading-7 text-slate-400">
            AI marketing consulting for brands that want intelligent systems, sharper campaigns, and growth with a human center.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Quick Links</h2>
          <div className="mt-4 grid gap-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-400 transition hover:text-cyan">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Contact</h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            <a className="flex items-center gap-2 hover:text-cyan" href={`mailto:${siteConfig.email}`}>
              <Mail className="h-4 w-4" /> {siteConfig.email}
            </a>
            <a className="flex items-center gap-2 hover:text-cyan" href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>
              <Phone className="h-4 w-4" /> {siteConfig.phone}
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {siteConfig.location}
            </span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <p>LinkedIn · Instagram · X</p>
      </div>
    </footer>
  );
}
