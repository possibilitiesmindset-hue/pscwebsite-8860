import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Layout, useSeo } from "../components/site/layout";
import { Banner, CtaBand, SectionTitle } from "../components/site/blocks";
import { EventCalendar } from "../components/site/event-calendar";
import { Reveal } from "../components/site/motion";
import { NEWS, SCHOOL_PHOTOS } from "../lib/content";
import { cn } from "../lib/utils";

export default function News() {
  useSeo("News & Events", "Latest news, upcoming events and celebrations at Precious School Complex, Sebrepor — open days, sports, carols and more.");
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  // Ghana observes UTC year-round. Event dates are local calendar dates, not times.
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = NEWS.filter((n) => n.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = NEWS.filter((n) => n.date < today).sort((a, b) => b.date.localeCompare(a.date));
  const list = tab === "upcoming" ? upcoming : past;
  const [feature, ...rest] = list;

  return (
    <Layout>
      <Banner image={SCHOOL_PHOTOS.courtyard.src} eyebrow="Stay connected" title="News & Events" />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionTitle kicker="What's on" title="School calendar" />
          <p className="mb-8 mt-4 rounded-xl border border-gold/40 bg-cream px-5 py-3 text-base text-navy">Sample school calendar — dates and events await confirmation.</p>
          <EventCalendar events={NEWS} today={today} />
        </div>
      </section>

      <section className="border-t border-navy/10 pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle kicker="Sample event listings" title={tab === "upcoming" ? "Coming up" : "Recent highlights"} />
            <div className="flex gap-2" role="tablist">
              {(["upcoming", "past"] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={cn("rounded-full px-5 py-2 font-display text-[13px] uppercase tracking-[0.14em] transition", tab === t ? "bg-navy text-white" : "border border-navy/15 text-navy hover:border-gold")}
                >
                  {t === "upcoming" ? "Upcoming" : "Past"}
                </button>
              ))}
            </div>
          </div>

          {feature ? (
            <>
              <Reveal key={tab} className="mt-12">
                <article className="rounded-[20px] border-t-2 border-gold bg-navy-deep text-white soft-shadow">
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <p className="flex items-center gap-2 font-display text-sm uppercase tracking-[0.18em] text-gold">
                      <CalendarDays className="h-4 w-4" aria-hidden /> <time dateTime={feature.date}>{feature.day} {feature.month} {feature.date.slice(0, 4)}</time> · {feature.category}
                    </p>
                    <h2 className="mt-4 text-4xl text-white md:text-5xl">{feature.title}</h2>
                    <p className="mt-4 font-serif text-xl italic text-white/85">{feature.excerpt}</p>
                  </div>
                </article>
              </Reveal>
              <div className="mt-6 border-t border-navy/15">
                {rest.map((n, i) => (
                  <Reveal key={n.title} delay={i * 0.05}>
                    <article className="group grid items-center gap-5 border-b border-navy/15 py-7 md:grid-cols-[110px_1fr] md:gap-10">
                      <div className="leading-none">
                        <p className="font-display text-5xl text-navy">{n.day}</p>
                        <p className="mt-1 font-serif text-lg italic text-gold-ink">{n.month} {n.date.slice(0, 4)}</p>
                      </div>
                      <div>
                        <p className="eyebrow text-blue">{n.category}</p>
                        <h3 className="mt-1 text-2xl font-normal md:text-3xl">{n.title}</h3>
                        <p className="mt-2 text-[17px] text-ink/75">{n.excerpt}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-12 font-serif text-xl italic text-ink/70">No {tab} events right now — check back soon.</p>
          )}
        </div>
      </section>
      <CtaBand />
    </Layout>
  );
}
