import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Camera, ZoomIn } from "lucide-react";
import { COPY, POLAS, type Lang } from "@/data/dubraska";
import { TitleTypeReveal } from "@/components/ui/TypewriterText";
import { PurePhotoLightbox } from "@/components/ui/PurePhotoLightbox";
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

      {/* Lightbox puro 4K sin info ni marco */}
      <PurePhotoLightbox
        src={active ? active.src : null}
        alt={active ? (lang === "es" ? active.labelEs : active.labelEn) : "Dubraska Soto"}
        onClose={() => setLbIdx(null)}
        onPrev={lbIdx !== null ? () => setLbIdx((lbIdx - 1 + POLAS.length) % POLAS.length) : undefined}
        onNext={lbIdx !== null ? () => setLbIdx((lbIdx + 1) % POLAS.length) : undefined}
      />
    </div>
  );
}
