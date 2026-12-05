import { Section } from "./section";
import { Reveal } from "./reveal";
import { born, year2025 } from "@/data/site";

export function Year() {
  return (
    <Section id="annee" tone="sand" title={year2025.title} intro={year2025.intro}>
      <div className="grid gap-5 md:grid-cols-3">
        {year2025.seasons.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.07}>
            <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-6 sm:p-7">
              <h3 className="font-serif text-2xl text-primary">{s.title}</h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-auto pt-5 text-sm italic text-accent">{s.caption}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-20">
        <Reveal>
          <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">{born.title}</h3>
          <p className="mt-3 max-w-2xl text-muted">{born.intro}</p>
        </Reveal>
        <ol className="mt-8 border-l border-line">
          {born.entries.map((o, i) => (
            <Reveal key={o.year} delay={i * 0.05}>
              <li className="relative pb-8 pl-6 last:pb-0 sm:pl-8">
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-primary"
                />
                <p className="text-sm font-medium text-accent">{o.year}</p>
                <div className="mt-1 max-w-2xl space-y-3 text-base leading-relaxed">
                  {o.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10">
          <a
            href="#pourquoi"
            className="inline-flex h-12 items-center justify-center rounded-full border border-primary px-6 font-medium text-primary transition-colors hover:bg-primary hover:text-white"
          >
            {born.moreCta}
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
