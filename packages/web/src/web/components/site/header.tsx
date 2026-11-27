import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, MapPin, X } from "lucide-react";
import { NAV, SCHOOL } from "../../lib/content";
import { cn } from "../../lib/utils";

export function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? location === "/" : location.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      {/* Utility bar */}
      <div className="hidden bg-navy-deep text-white/85 md:block">
        <div className="container-x flex h-10 items-center justify-between text-[14px]">
          <p className="font-serif italic text-gold">{SCHOOL.motto}</p>
          <div className="flex items-center gap-7">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden /> 9 Precious Street, Sebrepor
            </span>
            <a href={SCHOOL.phoneHref} className="flex items-center gap-2 hover:text-gold">
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden /> {SCHOOL.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled ? "border-navy/10 bg-white/92 shadow-[0_10px_30px_-18px_rgba(37,37,109,.35)] backdrop-blur-md" : "border-transparent bg-white",
        )}
      >
        <div className={cn("container-x flex items-center justify-between transition-all duration-300", scrolled ? "h-[72px]" : "h-[84px] md:h-[96px]")}>
          <Link href="/" className="flex items-center gap-3" aria-label="Precious School Complex — home">
            <img src="/logo.png" alt="Precious School Complex crest" className={cn("w-auto transition-all duration-300", scrolled ? "h-12" : "h-14 md:h-16")} />
            <span className="leading-none">
              <span className="block font-display text-[19px] font-medium uppercase tracking-[0.02em] text-navy md:text-[22px]">Precious</span>
              <span className="mt-1 block font-display text-[10px] uppercase tracking-[0.32em] text-blue md:text-[11px]">School Complex</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV.slice(1, 7).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "relative font-display text-[13.5px] uppercase tracking-[0.12em] text-navy transition-colors hover:text-blue",
                  "after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300",
                  isActive(n.href) ? "after:w-full" : "after:w-0 hover:after:w-full",
                )}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-gold !px-5 !py-3">
              Contact
            </Link>
          </nav>

          <button
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.dialog
            open
            onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
            className="fixed inset-0 z-[60] m-0 h-dvh w-full max-w-none flex flex-col bg-navy-deep text-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="container-x flex h-[84px] items-center justify-between">
              <img src="/logo.png" alt="" className="h-14 w-auto rounded-full bg-white p-1" />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-x mt-6 flex flex-1 flex-col gap-1">
              {NAV.map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <Link
                    href={n.href}
                    className={cn("block border-b border-white/10 py-3 font-display text-3xl uppercase", isActive(n.href) ? "text-gold" : "text-white")}
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="container-x pb-10 pt-6 text-white/80">
              <p className="font-serif text-lg italic text-gold">{SCHOOL.motto}</p>
              <a href={SCHOOL.phoneHref} className="mt-2 block text-lg">
                {SCHOOL.phone}
              </a>
            </div>
          </motion.dialog>
        )}
      </AnimatePresence>
    </>
  );
}
