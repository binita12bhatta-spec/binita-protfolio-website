import { Reveal } from "./animations";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center"
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal>
      <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
        {eyebrow ? (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan">{eyebrow}</p>
        ) : null}
        <h2 className="font-display text-3xl font-semibold text-white md:text-5xl">{title}</h2>
        {description ? <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">{description}</p> : null}
      </div>
    </Reveal>
  );
}
