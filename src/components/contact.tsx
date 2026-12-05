import { Camera, Mail, Phone, Play, Users } from "lucide-react";
import { Section } from "./section";
import { Reveal } from "./reveal";
import { links, participate, site } from "@/data/site";

const socials = [
  { label: "Facebook", href: links.facebook, Icon: Users },
  { label: "Instagram", href: links.instagram, Icon: Camera },
  { label: "YouTube", href: links.youtube, Icon: Play },
];

export function Participate() {
  return (
    <Section id="participer" tone="sand" title={participate.title}>
      <Reveal className="-mt-6 max-w-2xl">
        <a
          href={links.formVisit}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-7 text-base font-medium text-white transition-colors hover:bg-primary-hover sm:w-auto"
        >
          {participate.cta}
        </a>
        <p className="mt-10 text-base leading-relaxed text-muted sm:text-lg">{participate.questions}</p>
        <ul className="mt-5 flex flex-wrap gap-3">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <Mail className="size-4" aria-hidden />
              Mail
            </a>
          </li>
        </ul>
      </Reveal>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal className="-mt-6 space-y-5">
        <a href={site.phoneHref} className="flex items-center gap-3 text-xl font-medium hover:text-primary">
          <Phone className="size-5 text-primary" aria-hidden />
          {site.phone}
        </a>
        <a
          href={`mailto:${site.email}`}
          className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-base font-medium text-white transition-colors hover:bg-primary-hover"
        >
          Contactez-nous
        </a>
      </Reveal>
    </Section>
  );
}
