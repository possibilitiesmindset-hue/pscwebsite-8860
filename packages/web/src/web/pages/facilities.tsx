import { ShieldCheck, Droplets, Bus, HeartPulse, BookOpen, Trophy, Music } from "lucide-react";
import { Layout, useSeo } from "../components/site/layout";
import { Banner, CtaBand, SectionTitle } from "../components/site/blocks";
import { Reveal } from "../components/site/motion";
import { FACILITIES, SCHOOL_PHOTOS } from "../lib/content";

const FACILITY_ICONS = { book: BookOpen, sport: Trophy, music: Music };

const CARE = [
  { icon: ShieldCheck, title: "Secure Campus", text: "Gated compound with supervised drop-off and pick-up." },
  { icon: HeartPulse, title: "First Aid & Care", text: "Trained staff and a calm sick-bay for minor needs." },
  { icon: Droplets, title: "Clean & Hygienic", text: "Washrooms, hand-washing points and daily cleaning." },
  { icon: Bus, title: "Easy to Reach", text: "Centrally located in Sebrepor, close to the main roads." },
];

export default function Facilities() {
  useSeo("Facilities", "Explore the facilities at Precious School Complex, Sebrepor: bright classrooms, ICT lab, library, creche rooms, sports field and music spaces.");
  return (
    <Layout>
      <Banner image={SCHOOL_PHOTOS.tables.src} eyebrow="Our campus" title="Facilities" />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionTitle kicker="Spaces to grow" title="Designed around children" sub="Safe, bright and inspiring" align="center" />
          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((f, i) => {
              const Icon = f.icon ? FACILITY_ICONS[f.icon] : null;
              return (
                <Reveal key={f.title} delay={(i % 3) * 0.08}>
                  <article className="group h-full overflow-hidden rounded-[20px] border border-navy/10 bg-white soft-shadow">
                    {f.image && (
                      <div className="aspect-[4/3] overflow-hidden">
                        <img src={f.image.src} alt={f.image.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="relative p-7">
                      {Icon && <Icon className="mb-4 h-7 w-7 text-gold-ink" aria-hidden />}
                      {f.image && <span aria-hidden className="absolute -top-5 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-navy shadow-lg">{String(i + 1).padStart(2, "0")}</span>}
                      <h3 className="text-2xl font-normal">{f.title}</h3>
                      <p className="mt-2 text-[17px] text-ink/75">{f.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-white md:py-24">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARE.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="h-full rounded-[20px] border border-white/10 p-7 transition hover:border-gold/60">
                <c.icon className="h-8 w-8 text-gold" aria-hidden />
                <h3 className="mt-4 text-xl font-normal text-white">{c.title}</h3>
                <p className="mt-1 text-[16px] text-white/70">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
