import Image from "next/image";
import { Section } from "./section";
import { Reveal } from "./reveal";
import { home, links } from "@/data/site";
import { images } from "@/data/images";

export function Project() {
  return (
    <Section id="projet" title={home.futureTitle} intro={home.future}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={images.project.src}
              alt={images.project.alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">{home.joinTitle}</h3>
            <p className="mt-6 font-medium">{home.practicalTitle}</p>
          </Reveal>
          <div className="mt-3 space-y-4">
            {home.practical.map((p, i) => (
              <Reveal key={p} delay={i * 0.05}>
                <p className="text-base leading-relaxed text-muted">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a
              href={links.formVisit}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 font-medium text-white transition-colors hover:bg-primary-hover"
            >
              Envie de participer?
            </a>
            <a
              href={links.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center px-2 font-medium underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-primary"
            >
              Tu as des questions?
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
