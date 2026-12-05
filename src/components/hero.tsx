import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";
import { images } from "@/data/images";
import { home, links, site } from "@/data/site";

// Structure adaptée du composant « Editorial Image Hero » (21st.dev / felipemenezes098/hero-07)
export function Hero() {
  return (
    <section id="top" className="relative w-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[9/4]">
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent"
        />
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-20 pt-8 sm:px-8 sm:pb-28 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <p className="max-w-xs text-sm leading-relaxed text-muted sm:text-base">{site.tagline}</p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="flex flex-col items-start gap-6 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1"
        >
          <h1 className="font-serif text-3xl leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {home.title}
          </h1>
          {home.intro.map((p) => (
            <p key={p} className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {p}
            </p>
          ))}
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
            <a
              href={links.formVisit}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-medium text-white transition-colors hover:bg-primary-hover"
            >
              Envie de participer?
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="#ateliers"
              className="inline-flex h-12 items-center justify-center px-2 text-base font-medium underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-primary"
            >
              Formations et Teambuildings
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-4 lg:row-start-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl lg:max-w-none">
            <Image
              src={images.heroSide.src}
              alt={images.heroSide.alt}
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 384px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
