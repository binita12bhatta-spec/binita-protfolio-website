import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { DynamicIcon } from "./icon-map";
import { HoverLift } from "./animations";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <HoverLift>
      <article className="premium-border h-full rounded-3xl p-6 transition hover:border-cyan/40 hover:shadow-glow">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
          <DynamicIcon name={service.icon} />
        </div>
        <h3 className="font-display text-xl font-semibold text-white">{service.title}</h3>
        <p className="mt-3 min-h-24 leading-7 text-slate-400">{service.summary}</p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan transition hover:text-white"
        >
          Learn More <ArrowUpRight className="h-4 w-4" />
        </Link>
      </article>
    </HoverLift>
  );
}
