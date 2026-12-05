import { Section } from "./section";
import { Reveal } from "./reveal";
import { links, support } from "@/data/site";

export function Support() {
  return (
    <Section id="soutenir" tone="sand" title="Acheter une affiche">
      <Reveal className="-mt-6 max-w-3xl space-y-5">
        {support.paragraphs.map((p) => (
          <p key={p} className="text-base leading-relaxed text-muted sm:text-lg">
            {p}
          </p>
        ))}
        <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:gap-5">
          <a
            href={links.kofi}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 font-medium text-white transition-colors hover:bg-primary-hover"
          >
            {support.cta}
          </a>
          <a
            href={links.kofiPosters}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-primary px-7 font-medium text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Acheter une affiche
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
