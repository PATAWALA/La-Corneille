import { Section } from "./section";
import { Reveal } from "./reveal";
import { links, why } from "@/data/site";

function H({ children }: { children: React.ReactNode }) {
  return <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">{children}</h3>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-base leading-relaxed text-muted sm:text-lg">{children}</p>;
}

export function Why() {
  return (
    <Section id="pourquoi" title={why.title}>
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-x-16">
        <Reveal className="space-y-4">
          <H>{why.twoWordsTitle}</H>
          <P>
            <strong className="font-semibold text-foreground">{why.twoWordsLead}</strong>
            {why.twoWords}
          </P>
        </Reveal>

        <Reveal className="space-y-4">
          <H>{why.whyTitle}</H>
          {why.why.map((t) => (
            <P key={t}>{t}</P>
          ))}
        </Reveal>

        <Reveal className="space-y-4 lg:col-span-2">
          <H>{why.howTitle}</H>
          <P>{why.howIntro}</P>
          <ol className="grid gap-4 md:grid-cols-3">
            {why.how.map((t, i) => (
              <li key={t} className="rounded-2xl border border-line bg-card p-6">
                <span className="font-serif text-3xl text-primary">{i + 1}</span>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{t}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="space-y-4">
          <H>{why.periltitle}</H>
          {why.peril.map((t) => (
            <P key={t}>{t}</P>
          ))}
        </Reveal>

        <Reveal className="space-y-4">
          <H>{why.solutionTitle}</H>
          {why.solution.map((t) => (
            <P key={t}>{t}</P>
          ))}
        </Reveal>

        <Reveal className="space-y-4 lg:col-span-2">
          <H>{why.projectTitle}</H>
          <P>{why.project}</P>
          <dl className="grid gap-4 md:grid-cols-2">
            {why.points.map((p) => (
              <div key={p.title} className="rounded-2xl border border-line bg-card p-6">
                <dt className="font-serif text-xl text-primary">{p.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{p.text}</dd>
              </div>
            ))}
          </dl>
          <a
            href={links.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex h-12 items-center justify-center rounded-full border border-primary px-6 font-medium text-primary transition-colors hover:bg-primary hover:text-white"
          >
            {why.pdfCta}
          </a>
        </Reveal>

        <Reveal className="space-y-4 lg:col-span-2">
          <H>{why.goalTitle}</H>
          <P>{why.goal}</P>
          <ul className="space-y-3">
            {why.goals.map((g) => (
              <li key={g} className="flex gap-3 text-base leading-relaxed text-muted sm:text-lg">
                <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
