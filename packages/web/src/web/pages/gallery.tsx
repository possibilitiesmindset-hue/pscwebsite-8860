import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Layout, useSeo } from "../components/site/layout";
import { Banner } from "../components/site/blocks";
import { GALLERY, SCHOOL_PHOTOS } from "../lib/content";
import { cn } from "../lib/utils";

export default function Gallery() {
  useSeo("Gallery", "Photos of school life at Precious School Complex, Sebrepor — classrooms, campus spaces and the school community.");
  const cats = useMemo(() => ["All", ...Array.from(new Set(GALLERY.map((g) => g.category)))], []);
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = cat === "All" ? GALLERY : GALLERY.filter((g) => g.category === cat);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <Layout>
      <Banner image={SCHOOL_PHOTOS.balconies.src} eyebrow="Moments" title="Gallery" />
      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter gallery">
            {cats.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full px-5 py-2 font-display text-[13px] uppercase tracking-[0.14em] transition",
                  cat === c ? "bg-navy text-white" : "border border-navy/15 text-navy hover:border-gold",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            <AnimatePresence>
              {items.map((g, i) => (
                <motion.button
                  layout
                  key={g.src + g.category}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setOpen(i)}
                  className="group relative mb-5 block w-full overflow-hidden rounded-[20px] soft-shadow"
                  aria-label={`Open photo: ${g.alt}`}
                >
                  <img src={g.src} alt={g.alt} loading="lazy" className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", g.tall ? "aspect-[4/5]" : "aspect-[4/3]")} />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-deep/80 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-left">
                      <span className="eyebrow block text-gold">{g.category}</span>
                      <span className="mt-1 block font-serif text-lg italic text-white">{g.alt}</span>
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && items[open] && (
          <motion.dialog
            open
            className="fixed inset-0 z-[70] m-0 h-dvh w-full max-w-none flex items-center justify-center bg-navy-deep/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            aria-modal="true"
            aria-label={items[open].alt}
          >
            <button className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white" aria-label="Close" onClick={() => setOpen(null)}>
              <X className="h-5 w-5" />
            </button>
            <button
              className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white md:left-8"
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open - 1 + items.length) % items.length);
              }}
            >
              <ChevronLeft />
            </button>
            <motion.figure key={open} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img src={items[open].src} alt={items[open].alt} className="max-h-[80vh] w-auto rounded-[16px]" />
              <figcaption className="mt-4 text-center font-serif text-lg italic text-white/85">{items[open].alt}</figcaption>
            </motion.figure>
            <button
              className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white md:right-8"
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open + 1) % items.length);
              }}
            >
              <ChevronRight />
            </button>
          </motion.dialog>
        )}
      </AnimatePresence>
    </Layout>
  );
}
