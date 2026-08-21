import { GlowBackground } from "./glow-background";
import { Reveal } from "./animations";

export function PageHero({
  eyebrow,
  title,
  description
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40">
      <GlowBackground />
      <Reveal>
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          {eyebrow ? <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan">{eyebrow}</p> : null}
          <h1 className="font-display text-4xl font-semibold leading-tight text-white md:text-6xl">{title}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">{description}</p>
        </div>
      </Reveal>
    </section>
  );
}
