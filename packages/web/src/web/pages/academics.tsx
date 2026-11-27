import { Check } from "lucide-react";
import { Link } from "wouter";
import { Layout, useSeo } from "../components/site/layout";
import { Banner, CtaBand, SectionTitle } from "../components/site/blocks";
import { ParallaxImage, Reveal } from "../components/site/motion";
import { SCHOOL_PHOTOS, STAGES } from "../lib/content";
import { cn } from "../lib/utils";

const EXTRAS = ["Football & Athletics", "Music & Drumming", "Cultural Dance", "Debate & Spelling Bee", "Coding Club", "Scripture Union", "Art & Craft", "Reading Club"];

export default function Academics() {
  useSeo("Academics — Creche to JHS", "Explore Creche, Nursery, Kindergarten, Primary and JHS programmes at Precious School Complex, Sebrepor — GES-aligned teaching with Christian values and BECE preparation.");
  return (
    <Layout>
      <Banner image={SCHOOL_PHOTOS.writing.src} eyebrow="Academics" title="Learning for Life">
        <p className="mx-auto mt-6 max-w-2xl font-serif text-xl italic text-white/85">
          A complete basic education, from first words to the BECE.
        </p>
      </Banner>

      <nav aria-label="Stages" className="sticky top-[72px] z-30 border-b border-navy/10 bg-white/90 backdrop-blur">
        <div className="container-x flex gap-2 overflow-x-auto py-3">
          {STAGES.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full border border-navy/15 px-4 py-1.5 font-display text-[12.5px] uppercase tracking-[0.14em] text-navy transition hover:border-gold hover:bg-gold">
              {s.name}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-20 md:py-28">
        <div className="container-x space-y-24 md:space-y-32">
          {STAGES.map((s, i) => (
            <article id={s.id} key={s.id} className="grid scroll-mt-40 items-center gap-10 md:grid-cols-2 md:gap-16">
              <Reveal className={cn("relative", i % 2 === 1 && "md:order-2")}>
                <ParallaxImage src={s.image.src} alt={s.image.alt} className="aspect-[4/3] rounded-[20px] soft-shadow" strength={30} />
                <span className="absolute -bottom-6 left-6 rounded-2xl bg-navy px-5 py-3 font-display text-sm uppercase tracking-[0.16em] text-gold soft-shadow">{s.ages}</span>
              </Reveal>
              <div>
                <Reveal>
                  <span className="font-serif text-5xl italic text-gold-ink">0{i + 1}</span>
                  <h2 className="mt-2 text-[clamp(2.4rem,5vw,4rem)]">{s.name}</h2>
                  <p className="mt-5 text-[19px] text-ink/85">{s.summary}</p>
                </Reveal>
                <Reveal delay={0.1}>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {s.focus.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[17px]">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green/10 text-green">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/admissions" className="mt-8 inline-flex font-display text-sm uppercase tracking-[0.2em] text-blue hover:text-navy">
                    Enquire about {s.name} →
                  </Link>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr]">
          <SectionTitle kicker="Beyond the classroom" title="Co-curricular life" sub="Talents discovered, confidence built" />
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-3">
              {EXTRAS.map((e) => (
                <span key={e} className="rounded-full border border-navy/15 bg-white px-5 py-2.5 font-display text-sm uppercase tracking-[0.12em] text-navy transition hover:-translate-y-0.5 hover:border-gold hover:soft-shadow">
                  {e}
                </span>
              ))}
            </div>
            <p className="mt-8 text-[18px] text-ink/80">
              Every pupil takes part in weekly clubs, P.E. and creative arts. Termly excursions, cultural celebrations and
              inter-house competitions give children room to lead, collaborate and shine.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
