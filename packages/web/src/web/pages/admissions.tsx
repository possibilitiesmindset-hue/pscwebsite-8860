import { FileText, Phone } from "lucide-react";
import { Layout, useSeo } from "../components/site/layout";
import { Banner, NumberedRow, SectionTitle } from "../components/site/blocks";
import { Reveal } from "../components/site/motion";
import { EnquiryForm } from "../components/site/enquiry-form";
import { SCHOOL, SCHOOL_PHOTOS } from "../lib/content";

const STEPS = [
  { title: "Make an enquiry", text: "Fill the form below or call us — we'll answer questions and share fees for your child's level." },
  { title: "Visit the school", text: "Tour our campus, meet the teachers and see our classrooms in action." },
  { title: "Collect & submit forms", text: "Pick up the admission form at the school office and return it with the required documents." },
  { title: "Readiness assessment", text: "A friendly, age-appropriate assessment helps us place your child in the right class." },
  { title: "Welcome to Precious", text: "Receive your admission letter, uniform list and start date — and join the family." },
];

const DOCS = [
  "Copy of child's birth certificate",
  "Two recent passport-size photographs",
  "Immunisation / health record (Creche – KG)",
  "Last school report (Primary & JHS)",
  "Parent / guardian Ghana Card copy",
];

export default function Admissions() {
  useSeo("Admissions", "Apply to Precious School Complex, Sebrepor. Simple admission steps, required documents and an online enquiry form for Creche, Nursery, KG, Primary and JHS.");
  return (
    <Layout>
      <Banner image={SCHOOL_PHOTOS.courtyard.src} eyebrow="Admissions" title="Join the Family">
        <p className="mx-auto mt-6 max-w-2xl font-serif text-xl italic text-white/85">Admissions are open throughout the year, subject to space.</p>
      </Banner>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionTitle kicker="How to apply" title="Admission process" sub="Five simple steps" />
            <div className="mt-8 border-t border-navy/15">
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.05}>
                  <NumberedRow n={i + 1} title={s.title} text={s.text} />
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="lg:pt-24">
            <div className="rounded-[20px] bg-navy-deep p-8 text-white soft-shadow md:p-10">
              <FileText className="h-8 w-8 text-gold" aria-hidden />
              <h2 className="mt-4 text-3xl text-white">What to bring</h2>
              <ul className="mt-5 space-y-3">
                {DOCS.map((d) => (
                  <li key={d} className="flex gap-3 text-[17px] text-white/85">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" /> {d}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-serif text-lg italic text-gold">Prefer to speak to someone?</p>
                <a href={SCHOOL.phoneHref} className="mt-2 flex items-center gap-2 font-display text-2xl text-white hover:text-gold">
                  <Phone className="h-5 w-5" /> {SCHOOL.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="enquire" className="relative bg-cream py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle kicker="Enquire online" title="Start your child's application" sub="Save an enquiry or call us to arrange a visit" />
          <Reveal delay={0.1}>
            <EnquiryForm kind="admission" />
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
