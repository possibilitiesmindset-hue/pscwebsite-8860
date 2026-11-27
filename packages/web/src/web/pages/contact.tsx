import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { Layout, useSeo } from "../components/site/layout";
import { Reveal } from "../components/site/motion";
import { EnquiryForm } from "../components/site/enquiry-form";
import { SCHOOL } from "../lib/content";

export default function Contact() {
  useSeo("Contact Us", "Contact Precious School Complex at 9 Precious Street, Sebrepor, Greater Accra. Call +233 24 672 6594 or send us a message.");
  return (
    <Layout>
      <section className="relative overflow-hidden pb-16 pt-20 text-center md:pt-28">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-blue/10 blur-3xl" />
        <div className="container-x relative">
          <Reveal>
            <span className="rule-gold mx-auto w-14" />
            <p className="mt-4 font-serif text-lg italic text-ink/70">Get in touch</p>
            <h1 className="mt-1 text-[clamp(4rem,14vw,9rem)] leading-none">Contact</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <a href={SCHOOL.phoneHref} className="mt-6 block font-serif text-3xl italic text-navy hover:text-blue md:text-4xl">
              {SCHOOL.phone}
            </a>
            <p className="mt-3 text-lg text-ink/75">{SCHOOL.address.join(", ")}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <a href={SCHOOL.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
                <Navigation className="h-4 w-4" aria-hidden /> Get directions
              </a>
              <a href={SCHOOL.phoneHref} className="btn-outline text-navy hover:bg-navy hover:text-white">
                <Phone className="h-4 w-4" aria-hidden /> Call the School
              </a>
              <a href={SCHOOL.whatsapp} target="_blank" rel="noreferrer" className="btn-outline text-green hover:bg-green hover:text-white">
                <FaWhatsapp className="h-4 w-4" /> WhatsApp Us
              </a>
              <a href={SCHOOL.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline text-navy hover:bg-navy hover:text-white">
                <FaFacebook className="h-4 w-4" aria-hidden /> Follow us on Facebook
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-[20px] bg-navy-deep text-white soft-shadow">
              <iframe
                title="Google Maps location of Precious School Complex, 9 Precious Street, Sebrepor"
                src={SCHOOL.mapEmbedUrl}
                className="h-80 w-full flex-1 border-0 lg:h-auto lg:min-h-[340px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="grid gap-6 p-8 sm:grid-cols-3">
                <div>
                  <MapPin className="h-5 w-5 text-gold" aria-hidden />
                  <p className="eyebrow mt-3 text-gold">Address</p>
                  <address className="mt-1 text-[16px] not-italic text-white/85">
                    {SCHOOL.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  <a href={SCHOOL.mapPlaceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-[16px] leading-snug text-gold underline underline-offset-4 hover:text-white">
                    View on Google Maps
                  </a>
                </div>
                <div>
                  <Phone className="h-5 w-5 text-gold" aria-hidden />
                  <p className="eyebrow mt-3 text-gold">Phone</p>
                  <a href={SCHOOL.phoneHref} className="mt-1 block text-[16px] text-white/85 hover:text-gold">
                    {SCHOOL.phone}
                  </a>
                </div>
                <div>
                  <Clock className="h-5 w-5 text-gold" aria-hidden />
                  <p className="eyebrow mt-3 text-gold">Office hours</p>
                  <p className="mt-1 text-[16px] text-white/85">{SCHOOL.hours}</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mb-6 text-4xl">Send us a message</h2>
            <EnquiryForm kind="contact" />
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
