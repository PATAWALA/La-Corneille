import { CalendarDays, ChevronDown, Clock, MapPin } from "lucide-react";
import { Section } from "./section";
import { Reveal } from "./reveal";
import { site, workshops, workshopsIntro } from "@/data/site";

export function Workshops() {
  return (
    <Section id="ateliers" title={workshopsIntro.title}>
      <Reveal className="mb-10 max-w-3xl space-y-3 sm:-mt-6">
        <p className="font-medium">{workshopsIntro.howTitle}</p>
        {workshopsIntro.lines.map((l) => (
          <p key={l} className="text-base leading-relaxed text-muted sm:text-lg">
            {l}
          </p>
        ))}
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          {workshopsIntro.teambuilding}{" "}
          <a href={`mailto:${site.email}`} className="break-all font-medium text-primary underline underline-offset-4">
            {site.email}
          </a>
          {workshopsIntro.teambuildingEnd}
        </p>
      </Reveal>

      <ul className="grid gap-5 lg:grid-cols-2">
        {workshops.map((w, i) => (
          <Reveal key={w.title} delay={(i % 2) * 0.06}>
            <li className="flex h-full flex-col rounded-2xl border border-line bg-card p-6">
              <h3 className="font-serif text-xl leading-snug sm:text-2xl">{w.title}</h3>
              {w.pitch && <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{w.pitch}</p>}

              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                <li className="flex items-center gap-1.5">
                  <Clock className="size-4" aria-hidden />
                  {w.duration}
                </li>
                <li className="flex items-center gap-1.5 font-medium text-primary">{w.price}</li>
                {w.when && (
                  <li className="flex items-center gap-1.5">
                    <CalendarDays className="size-4" aria-hidden />
                    {w.when}
                  </li>
                )}
                <li className="flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden />
                  {w.place}
                </li>
              </ul>

              <details className="group mt-4 border-t border-line pt-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-medium text-primary [&::-webkit-details-marker]:hidden">
                  Plus d&apos;infos
                  <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                  {w.details.map((d) => (
                    <p key={d}>{d}</p>
                  ))}
                </div>
              </details>

              <div className="mt-auto flex flex-wrap gap-3 pt-5">
                {w.actions.map((a, idx) => (
                  <a
                    key={a.label}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      idx === 0
                        ? "inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
                        : "inline-flex h-11 items-center rounded-full border border-primary px-5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                    }
                  >
                    {a.label}
                  </a>
                ))}
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
