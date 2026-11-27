import { BookOpen, Crown, Cross, Leaf } from "lucide-react";
import { Layout, useSeo } from "../components/site/layout";
import { Banner, CtaBand, NumberedRow, SectionTitle } from "../components/site/blocks";
import { Reveal } from "../components/site/motion";
import { SCHOOL_PHOTOS, VALUES } from "../lib/content";

const CREST = [
  { icon: Crown, color: "text-gold", title: "The Crown", text: "Christ as King over our school, and the royal worth of every child." },
  { icon: BookOpen, color: "text-navy", title: "The Open Book", text: "The Word of God and a lifelong love for learning, open to all." },
  { icon: Cross, color: "text-blue", title: "The Cross", text: "Our faith foundation — love, sacrifice and service to others." },
  { icon: Leaf, color: "text-green", title: "The Laurel", text: "Excellence, achievement and the growth we celebrate in every pupil." },
];

export default function About() {
  useSeo("About Us", "Learn about Precious School Complex in Sebrepor — our mission, vision, Christian values and the meaning behind our crest, In God We Trust.");
  return (
    <Layout>
      <Banner image={SCHOOL_PHOTOS.balconies.src} eyebrow="About us" title="Our Story" />

      <section className="py-24 md:py-32">
        <div className="container-x grid items-start gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <Reveal>
            <img src={SCHOOL_PHOTOS.group.src} alt={SCHOOL_PHOTOS.group.alt} className="w-full rounded-[20px] soft-shadow" loading="lazy" />
          </Reveal>
          <div>
            <SectionTitle kicker="Who we are" title="A school built on faith & excellence" sub="Raising precious children for a brighter Ghana" />
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-[19px] text-ink/85">
                <p>
                  Precious School Complex was founded with a simple conviction: that every child is precious in God's sight
                  and deserves an education that develops the mind, the heart and the spirit together.
                </p>
                <p>
                  From our home at 9 Precious Street in Sebrepor, we serve families across the Greater Accra Region with a
                  complete basic education — from Creche through Junior High School — delivered by dedicated teachers in a
                  safe, orderly and loving environment.
                </p>
                <p>
                  Our motto, <em className="text-navy">In God We Trust</em>, is not just words on a crest. It is how we begin
                  each day, how we treat one another, and how we prepare our pupils to face the future with confidence.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-navy-deep py-24 text-white md:py-32">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            ["Our Mission", "To provide quality, Christ-centred education that nurtures every child academically, morally and spiritually, equipping them to excel and serve with integrity."],
            ["Our Vision", "To be a leading school in Ghana, known for producing confident, disciplined and God-fearing learners who shine in every sphere of life."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <div className="h-full rounded-[20px] border border-white/10 bg-white/[0.04] p-9 md:p-12">
                <span className="rule-gold w-12" />
                <h2 className="mt-5 text-4xl text-white md:text-5xl">{t}</h2>
                <p className="mt-5 font-serif text-xl italic leading-relaxed text-white/85">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionTitle kicker="Core values" title="What we stand for" />
            <div className="mt-8 border-t border-navy/15">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.05}>
                  <NumberedRow n={i + 1} title={v.title} text={v.text} />
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle kicker="Our crest" title="The meaning of our emblem" />
            <Reveal delay={0.1} className="mt-8 flex justify-center rounded-[20px] bg-cream p-8">
              <img src="/logo.png" alt="Precious School Complex crest with crown, open book, cross and laurel" className="h-56 w-auto md:h-64" />
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {CREST.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.06}>
                  <div className="h-full rounded-[20px] border border-navy/10 bg-white p-6 transition hover:-translate-y-1 hover:soft-shadow">
                    <c.icon className={`h-7 w-7 ${c.color}`} aria-hidden />
                    <h3 className="mt-3 text-xl font-normal">{c.title}</h3>
                    <p className="mt-1 text-[16px] text-ink/75">{c.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
