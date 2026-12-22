import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { COPY, PORTFOLIO_EDITORIAL, type Lang } from "@/data/dubraska";
import { asset } from "@/lib/utils";

interface PortfolioModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

const CATS = ["Todas", "Alta Moda", "Belleza", "Campañas", "Editorial", "Resort"] as const;

/** Galería editorial móvil de 30 fotografías curadas con filtros y Lightbox 4K */
export function PortfolioModal({ open, lang, onClose }: PortfolioModalProps) {
  const [cat, setCat] = useState<(typeof CATS)[number]>("Todas");
  const [lbIdx, setLbIdx] = useState<number | null>(null);
  const t = COPY[lang];

  const items = useMemo(
    () => (cat === "Todas" ? PORTFOLIO_EDITORIAL : PORTFOLIO_EDITORIAL.filter((p) => p.category === cat)),
    [cat],
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lbIdx !== null) setLbIdx(null);
        else onClose();
      } else if (lbIdx !== null && e.key === "ArrowRight") {
        setLbIdx((i) => (i === null ? null : (i + 1) % items.length));
      } else if (lbIdx !== null && e.key === "ArrowLeft") {
        setLbIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lbIdx, items.length, onClose]);

  useEffect(() => {
    setLbIdx(null);
  }, [cat, open]);

  if (typeof document === "undefined") return null;
  const active = lbIdx !== null ? items[lbIdx] ?? null : null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="portfolio-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={t.portfolioTitle}
          className="fixed inset-0 z-[92] flex justify-center bg-[#06111B]/85 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[460px] flex-col bg-gradient-to-b from-[#0A1826] via-[#0D1E2E] to-[#08121B] text-white"
          >
            {/* Header fijo */}
            <div className="border-b border-white/10 px-4 pb-3 pt-[max(env(safe-area-inset-top),50px)]">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11.5px] font-semibold text-white backdrop-blur-md"
                >
                  <ArrowLeft className="size-3.5" />
                  <span>{t.pricesBack}</span>
                </button>
                <span className="text-[11px] font-semibold text-[#7DD3FC]">
                  {items.length} {lang === "es" ? "fotos" : "photos"}
                </span>
              </div>
              <h2 className="mt-3 m-0 text-[22px] font-bold tracking-tight text-white">{t.portfolioTitle}</h2>
              <p className="mt-0.5 m-0 text-[11.5px] text-white/65">{t.portfolioSub}</p>

              {/* Filtros horizontales */}
              <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
                {CATS.map((c) => {
                  const isAct = cat === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCat(c)}
                      className={`shrink-0 cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                        isAct
                          ? "bg-gradient-to-r from-[#38BDF8] to-[#0284C7] text-white shadow-sm"
                          : "border border-white/15 bg-white/8 text-white/75 hover:text-white"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Collage Masonry 2 columnas móvil */}
            <div className="du-scroll flex-1 overflow-y-auto px-3.5 py-4">
              <div className="columns-2 gap-2.5">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLbIdx(idx)}
                    className="group relative mb-2.5 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-[18px] border border-white/12 bg-[#111C27] p-0 text-left transition-all duration-300 hover:scale-[1.03] hover:border-[#38BDF8]"
                  >
                    <img
                      src={asset(item.src)}
                      alt={lang === "es" ? item.labelEs : item.labelEn}
                      loading="lazy"
                      className="block h-auto w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/25 to-transparent px-2.5 pb-2 pt-8">
                      <span className="truncate text-[10px] font-semibold text-white">
                        {lang === "es" ? item.labelEs : item.labelEn}
                      </span>
                      <ZoomIn className="size-3.5 shrink-0 text-[#7DD3FC]" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Lightbox 4K */}
          <AnimatePresence>
            {active && lbIdx !== null && (
              <motion.div
                key="ed-lb"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLbIdx(null);
                }}
                className="fixed inset-0 z-[105] flex items-center justify-center bg-black/94 p-4 backdrop-blur-md"
              >
                <button
                  type="button"
                  aria-label="Anterior"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLbIdx((lbIdx - 1 + items.length) % items.length);
                  }}
                  className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/14 text-white"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <div onClick={(e) => e.stopPropagation()} className="flex max-h-[86svh] max-w-[90vw] flex-col items-center">
                  <img
                    src={asset(active.src)}
                    alt={lang === "es" ? active.labelEs : active.labelEn}
                    className="max-h-[78svh] w-auto rounded-2xl border border-white/20 object-contain"
                  />
                  <span className="mt-3 text-xs font-medium text-[#BAE6FD]">
                    {lang === "es" ? active.labelEs : active.labelEn} · {lbIdx + 1}/{items.length}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Siguiente"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLbIdx((lbIdx + 1) % items.length);
                  }}
                  className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/14 text-white"
                >
                  <ChevronRight className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label={t.close}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLbIdx(null);
                  }}
                  className="absolute right-4 top-12 grid size-9 cursor-pointer place-items-center rounded-full bg-white/14 text-white"
                >
                  <X className="size-4.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
