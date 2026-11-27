import { Link } from "wouter";
import { Clock, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { NAV, SCHOOL, STAGES } from "../../lib/content";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white/80">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue via-gold to-green" />
      <div className="container-x grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="Precious School Complex crest" className="h-20 w-auto rounded-full bg-white p-1.5" />
            <div>
              <p className="font-display text-2xl uppercase text-white">Precious</p>
              <p className="font-display text-[11px] uppercase tracking-[0.32em] text-blue">School Complex</p>
            </div>
          </div>
          <p className="mt-6 font-serif text-xl italic text-gold">“{SCHOOL.motto}”</p>
          <p className="mt-2 max-w-sm text-[17px] text-white/70">{SCHOOL.tagline}. A Christ-centred school for Creche, Nursery, KG, Primary and JHS.</p>
        </div>

        <div>
          <h2 className="eyebrow mb-5 text-gold">Explore</h2>
          <ul className="space-y-2.5">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow mb-5 text-gold">Programmes</h2>
          <ul className="space-y-2.5">
            {STAGES.map((s) => (
              <li key={s.id}>
                <Link href={`/academics#${s.id}`} className="transition-colors hover:text-gold">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow mb-5 text-gold">Visit Us</h2>
          <ul className="space-y-4 text-[17px]">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <div>
                <address className="not-italic">{SCHOOL.address.join(", ")}</address>
                <a href={SCHOOL.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-base text-gold underline underline-offset-4 hover:text-white">
                  Get directions
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <a href={SCHOOL.phoneHref} className="hover:text-gold">
                {SCHOOL.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>{SCHOOL.hours}</span>
            </li>
          </ul>
          <a
            href={SCHOOL.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm transition-colors hover:border-green hover:bg-green hover:text-white"
          >
            <FaWhatsapp className="h-4 w-4" /> Chat on WhatsApp
          </a>
          <a
            href={SCHOOL.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white transition-colors hover:border-gold hover:text-gold"
          >
            <FaFacebook className="h-4 w-4" aria-hidden /> Follow us on Facebook
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-sm text-white/55 md:flex-row">
          <p>© {new Date().getFullYear()} Precious School Complex, Sebrepor. All rights reserved.</p>
          <p className="font-serif italic">Nurturing Excellence for a Brighter Future</p>
        </div>
      </div>
    </footer>
  );
}
