import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function CTAButton({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const base =
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ink";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-[#5b2f21] via-[#7b61ff] to-cyan text-white shadow-glow hover:shadow-violet"
      : "border border-[#d7c8bb] bg-white/60 text-[#3a2017] hover:border-cyan/60 hover:bg-cyan/10";

  return (
    <Link className={`${base} ${styles} ${className}`} href={href} style={variant === "primary" ? { color: "#ffffff" } : undefined}>
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}
