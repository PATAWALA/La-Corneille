import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "default",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  tone?: "default" | "sand";
}) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", tone === "sand" && "bg-sand")}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-10 max-w-2xl sm:mb-14">
          {eyebrow && (
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
