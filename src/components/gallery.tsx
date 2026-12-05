"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Section } from "./section";
import { images } from "@/data/images";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const list = images.gallery;

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i + list.length - 1) % list.length)),
    [list.length],
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % list.length)),
    [list.length],
  );

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, prev, next]);

  return (
    <Section id="photos" title="Photos" intro="galerie photo">
      <ul className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
        {list.map((img, i) => (
          <li key={img.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full overflow-hidden rounded-xl bg-sand"
              aria-label={`Agrandir : ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse de photos"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Fermer"
            onClick={close}
            className="absolute right-3 top-3 inline-flex size-12 items-center justify-center rounded-full text-white hover:bg-white/10"
          >
            <X className="size-6" />
          </button>
          <button
            type="button"
            aria-label="Photo précédente"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full text-white hover:bg-white/10 sm:left-5"
          >
            <ChevronLeft className="size-7" />
          </button>
          <div className="relative h-full max-h-[85dvh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={list[index].src}
              alt={list[index].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            type="button"
            aria-label="Photo suivante"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full text-white hover:bg-white/10 sm:right-5"
          >
            <ChevronRight className="size-7" />
          </button>
        </div>
      )}
    </Section>
  );
}
