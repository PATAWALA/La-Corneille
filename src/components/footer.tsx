"use client";

import { useState } from "react";
import { links, newsletter, nav, site } from "@/data/site";

export function Footer() {
  const [email, setEmail] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Inscription à la newsletter");
    const body = encodeURIComponent(`Bonjour, merci d'inscrire cette adresse à la newsletter : ${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">{site.name}</p>
          <a href={site.phoneHref} className="mt-3 block text-sm text-background/80 hover:text-white">
            {site.phone}
          </a>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-background/80">
            <li>
              <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Instagram
              </a>
            </li>
            <li>
              <a href={links.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Facebook
              </a>
            </li>
            <li>
              <a href={links.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                YouTube
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Pied de page">
          <ul className="space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-background/80 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <form onSubmit={subscribe} className="text-sm">
          <label htmlFor="newsletter" className="mb-3 block font-medium">
            {newsletter.title}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
            <input
              id="newsletter"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletter.placeholder}
              className="h-11 min-w-0 flex-1 rounded-full bg-white/10 px-4 text-base text-white placeholder:text-white/50"
            />
            <button
              type="submit"
              className="h-11 shrink-0 rounded-full bg-white px-5 font-medium text-foreground transition-colors hover:bg-primary-soft"
            >
              {newsletter.cta}
            </button>
          </div>
        </form>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-6 text-xs text-background/60 sm:px-8">
          <p>
            {site.name} · Infos légales:{" "}
            <a href={site.bceUrl} target="_blank" rel="noopener noreferrer" className="underline">
              Données de l&apos;entité enregistrée | BCE Public Search
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
