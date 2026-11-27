import type { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ParallaxImage, Reveal } from "./motion";
import { cn } from "../../lib/utils";

/** Full-bleed parallax banner with a centered gold rule, italic eyebrow and giant condensed title. */
export function Banner({
  image,
  eyebrow,
  title,
  children,
  className,
  height = "min-h-[420px] md:min-h-[560px]",
  level = 1,
}: {
  level?: 1 | 2;
  image?: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  height?: string;
}) {
  return (
    <section className={cn("relative isolate flex items-center justify-center overflow-hidden grain", height, className)}>
      {image ? (
        <>
          <ParallaxImage src={image} alt="" className="absolute inset-0 -z-10" strength={90} />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/70 via-navy/55 to-navy-deep/80" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-deep via-navy to-navy-deep" />
      )}
      <div className="container-x py-24 text-center text-white">
        <Reveal>
          <span className="rule-gold mx-auto mb-4 w-16" />
          <p className="font-serif text-xl italic text-white/90 md:text-2xl">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.1}>
          {level === 1 ? (
            <h1 className="mt-3 text-[clamp(2.75rem,9vw,7rem)] font-medium leading-[0.95] text-white">{title}</h1>
          ) : (
            <h2 className="mt-3 text-[clamp(2.75rem,9vw,7rem)] font-medium leading-[0.95] text-white">{title}</h2>
          )}
        </Reveal>
        {children && <Reveal delay={0.2}>{children}</Reveal>}
      </div>
    </section>
  );
}

export function SectionTitle({
  kicker,
  title,
  sub,
  align = "left",
  light,
  className,
}: {
  kicker?: string;
  title: ReactNode;
  sub?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {kicker && (
        <div className={cn("mb-5 flex items-center gap-4", align === "center" && "justify-center")}>
          <span className="rule-gold w-12" />
          <span className={cn("eyebrow", light ? "text-gold" : "text-blue")}>{kicker}</span>
          {align === "center" && <span className="rule-gold w-12" />}
        </div>
      )}
      <h2 className={cn("text-[clamp(2.4rem,5.4vw,4.5rem)]", light && "text-white")}>{title}</h2>
      {sub && <p className={cn("subhead mt-4 text-2xl md:text-[1.75rem] leading-snug", light && "text-gold")}>{sub}</p>}
    </Reveal>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="container-x relative text-center">
        <Reveal>
          <span className="rule-gold mx-auto w-14" />
          <p className="mt-4 font-serif text-lg italic text-ink/70">Admissions are open</p>
          <h2 className="mt-2 text-[clamp(2.6rem,7vw,5.5rem)]">Give your child a precious start</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink/80 md:text-xl">
            We welcome children from Creche to JHS. Book a visit, meet our teachers and see why families across Sebrepor
            trust us with their most precious gift.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/admissions" className="btn-gold">
              Begin Admission <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="tel:+233246726594" className="btn-outline text-navy hover:bg-navy hover:text-white">
              Call +233 24 672 6594
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function NumberedRow({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div className="group flex gap-6 border-b border-navy/15 py-6 transition-colors md:gap-8">
      <span className="w-12 shrink-0 font-serif text-4xl italic leading-none text-gold-ink transition-transform duration-500 group-hover:-translate-y-1 md:text-[2.6rem]">
        {String(n).padStart(2, "0")}
      </span>
      <div>
        <h3 className="text-xl font-normal text-navy md:text-2xl">{title}</h3>
        <p className="mt-1 text-[17px] text-ink/75">{text}</p>
      </div>
    </div>
  );
}
