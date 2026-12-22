import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, Sparkles } from "lucide-react";
import { CONTENT_ITEMS, COPY, type Lang } from "@/data/dubraska";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { asset } from "@/lib/utils";

interface CardHandGalleryProps {
  lang: Lang;
  seen: boolean;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * Card Hand Gallery (ruixen.ui/card-hand-gallery adaptado a móvil y fiel a strip_03.pdf):
 * - Foto protagonista grande al frente con máximo protagonismo.
 * - Por defecto muestra SOLO el título; al presionar la foto aparece la información completa.
 * - Abanico amplio detrás/debajo para cambiar entre las 6 categorías con movimiento de mano de cartas.
 * - Sin botón "Dale clic": solo el texto pequeño de indicación abajo.
 */
export function CardHandGallery({ lang, seen, onOpenPhoto }: CardHandGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  const current = CONTENT_ITEMS[activeIdx];
  const currentCopy = current[lang];
  const t = COPY[lang];

  const handleSelectCard = (idx: number) => {
    if (idx === activeIdx) {
      setShowInfo((v) => !v);
    } else {
      setActiveIdx(idx);
      setShowInfo(false);
    }
  };

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Contador 1/6 fiel a strip_03 */}
      <div className="mb-2.5 text-[12px] font-medium tracking-[0.06em] text-[#0B1219]/48">
        <span className="tabular-nums font-semibold text-[#0B1219]/75">{activeIdx + 1}</span>
        <span>/</span>
        <span className="tabular-nums">{CONTENT_ITEMS.length}</span>
      </div>

      {/* Escenario Card Hand Gallery: foto protagonista grande al frente + abanico amplio detrás */}
      <div className="relative flex w-full flex-col items-center pb-14">
        {/* Foto principal con máximo protagonismo */}
        <motion.div
          layout
          onClick={() => setShowInfo((v) => !v)}
          animate={{
            scale: showInfo ? 1.03 : 1,
            y: showInfo ? -4 : 0,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className={`relative z-30 w-[86%] max-w-[366px] cursor-pointer overflow-hidden rounded-[26px] border-2 bg-[#11151C] transition-shadow duration-300 ${
            showInfo
              ? "border-[#38BDF8] shadow-[0_26px_60px_rgba(14,165,233,0.32),0_10px_24px_rgba(0,0,0,0.28)]"
              : "border-white shadow-[0_20px_48px_rgba(11,18,25,0.22)]"
          }`}
        >
          <div className="relative aspect-[3/4.2] w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={asset(current.image)}
                alt={`${currentCopy.title} — Dubraska Soto`}
                initial={{ opacity: 0.25, scale: 1.06, y: 12 }}
                animate={{ opacity: 1, scale: showInfo ? 1.04 : 1, y: 0 }}
                exit={{ opacity: 0.15, scale: 0.96 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                style={{ objectPosition: current.objectPosition ?? "50% 18%" }}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </AnimatePresence>

            {/* Botón discreto esquina superior izquierda para abrir foto pura sin texto */}
            <button
              type="button"
              aria-label={lang === "es" ? "Ver foto completa" : "View full photo"}
              onClick={(e) => {
                e.stopPropagation();
                onOpenPhoto(current.image, currentCopy.title);
              }}
              className="absolute left-3 top-3 z-20 grid size-8 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/38 text-white backdrop-blur-md transition hover:bg-black/65"
            >
              <Expand className="size-3.5" />
            </button>

            {/* Indicador táctil sutil arriba a la derecha */}
            <div className="pointer-events-none absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full border border-white/40 bg-black/38 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-md">
              <Sparkles className="size-3 text-[#7DD3FC]" />
              <span>{showInfo ? (lang === "es" ? "Info" : "Info") : (lang === "es" ? "Tocar" : "Tap")}</span>
            </div>

            {/* Por defecto SOLO título; al presionar la foto aparece la información */}
            <div
              className={`absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end px-4 pb-5 pt-20 text-center text-white transition-all duration-300 ${
                showInfo
                  ? "bg-gradient-to-t from-black/92 via-black/74 to-transparent"
                  : "bg-gradient-to-t from-black/78 via-black/30 to-transparent"
              }`}
            >
              <h3 className="m-0 text-[21px] font-light leading-[1.12] tracking-[-0.02em] text-white drop-shadow-sm">
                {currentCopy.title.split(" ").slice(0, -1).join(" ")}{" "}
                <strong className="font-bold">{currentCopy.title.split(" ").slice(-1)[0]}</strong>
              </h3>

              <AnimatePresence initial={false}>
                {showInfo && (
                  <motion.div
                    key={`info-${current.id}-${lang}`}
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 8 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <TypewriterText
                      key={`tw-${current.id}-${lang}`}
                      start={seen && showInfo}
                      speed={4}
                      delayMs={20}
                      segments={[{ text: currentCopy.description }]}
                      className="text-[11.8px] leading-[1.44] text-white/94"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Abanico amplio estilo ruixen.ui/card-hand-gallery asomando por debajo y a los lados */}
        <div className="relative z-20 -mt-12 flex h-[112px] w-full max-w-[420px] items-end justify-center">
          {CONTENT_ITEMS.map((item, idx) => {
            const center = (CONTENT_ITEMS.length - 1) / 2;
            const offset = idx - center;
            const angle = offset * 10.5;
            const translateX = offset * 56;
            const translateY = Math.abs(offset) * 9;
            const isAct = idx === activeIdx;

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={item[lang].title}
                onClick={() => handleSelectCard(idx)}
                animate={{
                  rotate: angle,
                  x: translateX,
                  y: isAct ? translateY - 12 : translateY,
                  scale: isAct ? 1.08 : 0.96,
                }}
                whileHover={{ y: translateY - 22, scale: 1.1, rotate: angle * 0.5 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                style={{ zIndex: isAct ? 28 : 10 + idx }}
                className={`absolute bottom-0 h-[116px] w-[86px] cursor-pointer overflow-hidden rounded-[18px] border-2 bg-[#11151C] p-0 shadow-[0_12px_28px_rgba(11,18,25,0.24)] focus:outline-none ${
                  isAct ? "border-[#38BDF8] ring-2 ring-[#7DD3FC]/65" : "border-white/95"
                }`}
              >
                <img
                  src={asset(item.image)}
                  alt={item[lang].shortTitle}
                  loading="lazy"
                  draggable={false}
                  style={{ objectPosition: item.objectPosition ?? "50% 18%" }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-1 pb-1.5 pt-4 text-center">
                  <span className="block truncate text-[9px] font-bold tracking-[0.02em] text-white">
                    {item[lang].shortTitle}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Solo texto pequeño de indicación abajo (sin botón "Dale clic") */}
      <p className="-mt-8 m-0 px-4 text-center text-[11px] font-medium text-[#0B1219]/52">
        {t.contentTapHint}
      </p>
    </div>
  );
}
