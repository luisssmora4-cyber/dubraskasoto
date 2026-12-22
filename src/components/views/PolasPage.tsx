import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Camera, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { COPY, POLAS, type Lang } from "@/data/dubraska";
import { TitleTypeReveal } from "@/components/ui/TypewriterText";
import { asset } from "@/lib/utils";

interface PolasPageProps {
  lang: Lang;
  onBack: () => void;
  onToggleLang: () => void;
}

/**
 * Página dedicada estilo Collage de Polas (`#/polas`):
 * Exclusivamente las 18 Polas (Polaroids / Digitals) de Dubraska Soto en luz natural de estudio.
 */
export function PolasPage({ lang, onBack, onToggleLang }: PolasPageProps) {
  const [lbIdx, setLbIdx] = useState<number | null>(null);
  const t = COPY[lang];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lbIdx !== null) setLbIdx(null);
      else if (lbIdx !== null && e.key === "ArrowRight") setLbIdx((lbIdx + 1) % POLAS.length);
      else if (lbIdx !== null && e.key === "ArrowLeft") setLbIdx((lbIdx - 1 + POLAS.length) % POLAS.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lbIdx]);

  const active = lbIdx !== null ? POLAS[lbIdx] ?? null : null;

  return (
    <div
      className="min-h-[100svh] w-full pb-16 pt-[max(env(safe-area-inset-top),50px)]"
      style={{
        background:
          "linear-gradient(180deg, #E4F4FF 0%, #F4FAFF 22%, #FFFFFF 58%, #F6FBFF 100%)",
      }}
    >
      {/* Cabecera */}
      <div className="mx-auto flex w-full max-w-[460px] items-center justify-between px-4">
        <button
          type="button"
          onClick={onBack}
          className="du-liquid-glass inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold text-[#0B2239] transition active:scale-95"
        >
          <ArrowLeft className="size-3.5" />
          <span>{t.pricesBack}</span>
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className="du-liquid-glass cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-bold text-[#0369A1]"
        >
          {lang === "es" ? "EN" : "ES"}
        </button>
      </div>

      {/* Título editorial */}
      <div className="mx-auto mt-5 max-w-[420px] px-5 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0284C7] shadow-xs">
          <Camera className="size-3" />
          <span>Digitals · Studio Natural</span>
        </span>

        <TitleTypeReveal
          lightText={lang === "es" ? "MIS " : "MY "}
          boldText="POLAS"
          start
          className="mt-3 text-[36px] leading-none"
        />

        <p className="mt-2.5 text-[12px] font-medium text-[#0B2239]/65">{t.polasSub}</p>
      </div>

      {/* Collage Masonry Exclusivo de Polas (solo las 18 polas puras) */}
      <div className="mx-auto mt-6 max-w-[460px] px-3.5">
        <div className="columns-2 gap-2.5">
          {POLAS.map((pola, idx) => (
            <motion.button
              key={pola.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.035, 0.5) }}
              onClick={() => setLbIdx(idx)}
              className="group relative mb-2.5 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-[20px] border-2 border-white bg-white p-0 text-left shadow-[0_10px_28px_rgba(14,165,233,0.12)] transition-all duration-300 hover:scale-[1.035] hover:border-[#38BDF8] hover:shadow-[0_16px_36px_rgba(2,132,199,0.22)]"
            >
              <img
                src={asset(pola.src)}
                alt={lang === "es" ? pola.labelEs : pola.labelEn}
                loading={idx < 4 ? "eager" : "lazy"}
                draggable={false}
                className="block h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#071522]/78 via-[#071522]/22 to-transparent px-2.5 pb-2 pt-7">
                <span className="truncate text-[9.5px] font-semibold text-white">
                  {lang === "es" ? pola.labelEs : pola.labelEn}
                </span>
                <ZoomIn className="size-3.5 shrink-0 text-[#BAE6FD]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox 4K */}
      <AnimatePresence>
        {active && lbIdx !== null && (
          <motion.div
            key="pola-lb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLbIdx(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06101A]/94 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              aria-label="Anterior"
              onClick={(e) => {
                e.stopPropagation();
                setLbIdx((lbIdx - 1 + POLAS.length) % POLAS.length);
              }}
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div onClick={(e) => e.stopPropagation()} className="flex max-h-[86svh] max-w-[90vw] flex-col items-center">
              <img
                src={asset(active.src)}
                alt={lang === "es" ? active.labelEs : active.labelEn}
                className="max-h-[78svh] w-auto rounded-2xl border-2 border-white/25 bg-white object-contain"
              />
              <span className="mt-3 text-xs font-medium text-[#BAE6FD]">
                {lang === "es" ? active.labelEs : active.labelEn} · {lbIdx + 1}/{POLAS.length}
              </span>
            </div>
            <button
              type="button"
              aria-label="Siguiente"
              onClick={(e) => {
                e.stopPropagation();
                setLbIdx((lbIdx + 1) % POLAS.length);
              }}
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white"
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
              className="absolute right-4 top-12 grid size-9 cursor-pointer place-items-center rounded-full bg-white/15 text-white"
            >
              <X className="size-4.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
