import { useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Layout, useSeo } from "../components/site/layout";
import { Banner, CtaBand, NumberedRow, SectionTitle } from "../components/site/blocks";
import { ParallaxImage, Reveal } from "../components/site/motion";
import { GALLERY, NEWS, SCHOOL, SCHOOL_PHOTOS, STAGES, TESTIMONIALS, WHY } from "../lib/content";

function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], reduce ? [0, 0] : [0, 180]);
  return (
    <section className="relative">
      <div className="relative isolate h-[78vh] min-h-[560px] overflow-hidden md:h-[86vh]">
        <motion.img
          src="/images/homepage-courtyard.png"
          alt="Precious School Complex courtyard with colourful welcome signs and pupils on the balconies"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          style={{ y }}
          initial={reduce ? false : { scale: 1.15 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/85 via-navy/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-navy-deep/70 to-transparent" />
        <div className="container-x flex h-full flex-col justify-center pb-28 md:pb-36">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6 inline-flex w-fit items-center gap-3 rounded-full border border-gold/50 bg-navy-deep/40 py-1.5 pl-1.5 pr-5 backdrop-blur"
          >
            <img src="/logo.png" alt="" className="h-9 w-9 rounded-full bg-white p-0.5" />
            <span className="font-serif text-lg italic text-gold">{SCHOOL.motto}</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl text-[clamp(3rem,9vw,7.25rem)] leading-[0.92] text-white"
          >
            Nurturing Excellence
            <span className="block text-gold">for a Brighter Future</span>
          </motion.h1>
        </div>
      </div>

      {/* Overlapping navy panel (editorial) */}
      <div className="container-x relative z-10 -mt-24 md:-mt-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-8 rounded-[20px] bg-navy-deep p-8 text-white soft-shadow md:max-w-[720px] md:p-12"
        >
          <p className="font-serif text-xl italic leading-relaxed text-white/90 md:text-[1.6rem] md:leading-[1.55]">
            Precious School Complex is a Christ-centred private school in Sebrepor, nurturing children from Creche to Junior
            High with excellent teaching, godly values and genuine care.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/admissions" className="btn-gold">
              Apply for Admission <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about" className="btn-outline text-white hover:border-gold hover:text-gold">
              Discover Precious
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Welcome() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x grid items-center gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
        <Reveal className="relative">
          <div aria-hidden className="absolute -bottom-5 -left-5 h-full w-full rounded-[20px] border-2 border-gold/70" />
          <ParallaxImage src="/images/welcome-classroom.png" alt="Precious School Complex children practising writing in their classroom" className="aspect-[4/5] rounded-[20px] soft-shadow" strength={30} />
          <div className="absolute -right-4 -top-4 hidden rounded-2xl bg-green px-5 py-4 text-white soft-shadow md:block">
            <p className="font-display text-3xl leading-none">Creche – JHS</p>
            <p className="mt-1 text-sm italic text-white/85">One family, every stage</p>
          </div>
        </Reveal>
        <div>
          <SectionTitle kicker="Welcome" title="Welcome to Precious" sub="Where every child is treasured" />
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-5 text-[18px] text-ink/85 md:text-[19px]">
              <p>
                At Precious School Complex, we believe every child is a precious gift from God, entrusted to us for a season of
                growth. Our classrooms are warm, our standards are high, and our teachers know each pupil by name.
              </p>
              <p>
                Through a GES-aligned curriculum, daily devotion and a rich programme of sports, music, ICT and culture, we
                shape confident, disciplined and kind young people — ready for the next stage of school and for life.
              </p>
            </div>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-display text-sm uppercase tracking-[0.2em] text-blue hover:text-navy">
              Our story & values <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Stats in editorial rule style */}
      <div className="container-x mt-24 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["5 Learning Stages", "Creche · Nursery · KG · Primary · JHS"],
          ["Ages 1 to 15", "One caring school community"],
          ["Daily Devotion", "Faith at the heart of every day"],
          ["GES-Aligned", "Standards-based curriculum"],
          ["Small Classes", "Personal attention for every child"],
          ["BECE Ready", "Focused JHS preparation"],
        ].map(([t, s], i) => (
          <Reveal key={t} delay={i * 0.06} className="flex items-start gap-5">
            <span className="rule-gold mt-5 w-12 shrink-0" />
            <div>
              <p className="font-display text-3xl uppercase text-navy md:text-[2.1rem]">{t}</p>
              <p className="mt-1 font-display text-[13px] uppercase tracking-[0.14em] text-ink/55">{s}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Stages() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle kicker="Academics" title="A path from first steps to BECE" sub="Five stages, one seamless journey" />
          <Reveal>
            <Link href="/academics" className="btn-outline text-navy hover:bg-navy hover:text-white">
              All Programmes
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              <Link href={`/academics#${s.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[20px] soft-shadow">
                <img src={s.image.src} alt={s.image.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="font-serif text-lg italic text-gold">0{i + 1}</span>
                  <h3 className="mt-1 text-3xl text-white">{s.name}</h3>
                  <p className="mt-1 font-display text-[12px] uppercase tracking-[0.16em] text-white/75">{s.ages}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-display text-[12px] uppercase tracking-[0.2em] text-gold opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <SectionTitle kicker="Why Precious" title="Why families choose us" />
          <div className="mt-8 border-t border-navy/15">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.05}>
                <NumberedRow n={i + 1} title={w.title} text={w.text} />
              </Reveal>
            ))}
          </div>
        </div>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <ParallaxImage src={SCHOOL_PHOTOS.classroom.src} alt={SCHOOL_PHOTOS.classroom.alt} className="aspect-[4/5] rounded-[20px] soft-shadow" strength={30} />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="ml-8 block h-14 w-px bg-navy/30" />
            <p className="font-serif text-2xl italic leading-snug text-navy md:text-[1.7rem]">
              Want to see it for yourself? Visit our campus and spend a morning with us.
            </p>
            <Link href="/contact" className="btn-gold mt-6">
              Book a School Visit
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((p) => (p + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  return (
    <section className="pb-24 md:pb-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="order-2 lg:order-1">
          <Reveal>
            <div className="flex items-center gap-5">
              <h2 className="text-[clamp(2.2rem,4.5vw,3.5rem)]">What parents are saying</h2>
            </div>
            <p className="mt-4 text-sm text-ink/60">Illustrative testimonials — replace with verified parent feedback.</p>
            <Quote className="mt-6 h-8 w-8 text-gold" aria-hidden />
          </Reveal>
          <div className="min-h-[220px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.blockquote key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45 }}>
                <p className="mt-4 font-serif text-xl italic leading-relaxed text-ink/85 md:text-[1.4rem]">{t.quote}</p>
                <footer className="mt-6">
                  <p className="font-display text-lg uppercase text-navy">{t.name}</p>
                  <p className="text-[15px] text-ink/60">{t.role}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-navy/20 text-navy transition hover:border-gold hover:bg-gold">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-navy/20 text-navy transition hover:border-gold hover:bg-gold">
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="ml-3 font-display text-sm tracking-[0.2em] text-ink/50">
              0{i + 1} / 0{TESTIMONIALS.length}
            </span>
          </div>
        </div>
        <Reveal className="relative order-1 lg:order-2">
          <span className="absolute -left-24 top-10 hidden h-px w-28 bg-navy/30 lg:block" />
          <ParallaxImage src={SCHOOL_PHOTOS.pencils.src} alt={SCHOOL_PHOTOS.pencils.alt} className="aspect-[16/11] rounded-[20px] soft-shadow" strength={22} />
        </Reveal>
      </div>
    </section>
  );
}

function News() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle kicker="News & Events" title="Life at Precious" sub="Sample events for the school calendar" />
          <Reveal>
            <Link href="/news" className="btn-outline text-navy hover:bg-navy hover:text-white">
              All News
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {NEWS.slice(0, 3).map((n, i) => (
            <Reveal key={n.title} delay={i * 0.08}>
              <article className="h-full rounded-[20px] border-t-2 border-gold bg-white p-7 soft-shadow">
                <div className="flex items-center gap-4 border-b border-navy/10 pb-5">
                  <time dateTime={n.date} className="rounded-xl bg-cream px-3 py-2 text-center leading-none">
                    <span className="block font-display text-2xl text-navy">{n.day}</span>
                    <span className="mt-1 block font-display text-[11px] uppercase tracking-[0.2em] text-gold-ink">{n.month}</span>
                  </time>
                  <p className="eyebrow text-blue">{n.category}</p>
                </div>
                <h3 className="mt-5 text-2xl font-normal">{n.title}</h3>
                <p className="mt-3 text-[17px] text-ink/75">{n.excerpt}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryStrip() {
  const items = [...GALLERY, ...GALLERY];
  return (
    <section aria-label="Gallery preview" className="overflow-hidden py-20">
      <div className="flex w-max animate-[marquee_60s_linear_infinite] gap-5 hover:[animation-play-state:paused]">
        {items.map((g, i) => (
          <Link key={i} href="/gallery" className="block h-56 w-80 shrink-0 overflow-hidden rounded-[20px] md:h-72 md:w-[26rem]" aria-hidden={i >= GALLERY.length} tabIndex={i >= GALLERY.length ? -1 : 0}>
            <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          </Link>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </section>
  );
}

export default function Index() {
  useSeo("", "Precious School Complex — a Christ-centred private school at 9 Precious Street, Sebrepor, Greater Accra, offering Creche, Nursery, KG, Primary and JHS.");
  return (
    <Layout>
      <Hero />
      <Welcome />
      <Stages />
      <Banner level={2} height="min-h-[340px] md:min-h-[440px]" eyebrow="Our foundation" title={<>In God We Trust</>}>
        <p className="mx-auto mt-6 max-w-2xl font-serif text-xl italic text-white/85 md:text-2xl">
          Every day begins with prayer, worship and the Word — so our children grow in wisdom, stature and favour with God
          and man.
        </p>
      </Banner>
      <Why />
      <Testimonials />
      <News />
      <GalleryStrip />
      <CtaBand />
    </Layout>
  );
}
