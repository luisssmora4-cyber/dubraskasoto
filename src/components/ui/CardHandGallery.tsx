import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { CONTENT_ITEMS, COPY, type Lang } from "@/data/dubraska";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { asset } from "@/lib/utils";

interface CardHandGalleryProps {
  lang: Lang;
  seen: boolean;
}

/**
 * Card Hand Gallery (inspirado en 21st.dev · ruixen.ui/card-hand-gallery):
 * - Foto principal más grande arriba (fiel al diseño del PDF).
 * - Al tocar la foto principal, se agranda suavemente un poco más y muestra/enfoca toda la info dentro.
 * - Debajo, el abanico interactivo de cartas reales de Dubraska (6 áreas reales de contenido)
 *   + botón Liquid Metal "Dale clic" para avanzar o expandir detalle.
 */
export function CardHandGallery({ lang, seen }: CardHandGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const current = CONTENT_ITEMS[activeIdx];
  const currentCopy = current[lang];
  const t = COPY[lang];

  const handleSelect = (idx: number) => {
    if (idx === activeIdx) {
      setExpanded((v) => !v);
    } else {
      setActiveIdx(idx);
      setExpanded(true);
    }
  };

  const handleNext = () => {
    setActiveIdx((i) => (i + 1) % CONTENT_ITEMS.length);
    setExpanded(true);
  };

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Contador 1/6 .. 6/6 fiel al PDF */}
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-0.5 text-[12px] font-semibold tracking-[0.12em] text-[#0B1219]/65 shadow-xs backdrop-blur-sm">
        <span className="tabular-nums text-[#0284C7]">{activeIdx + 1}</span>
        <span>/</span>
        <span className="tabular-nums">{CONTENT_ITEMS.length}</span>
      </div>

      {/* Tarjeta principal más grande: al tocarla se agranda un poco más y despliega la info completa */}
      <motion.div
        layout
        onClick={() => setExpanded((v) => !v)}
        animate={{
          scale: expanded ? 1.045 : 1,
          y: expanded ? -4 : 0,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className={`relative z-20 w-[84%] max-w-[348px] cursor-pointer overflow-hidden rounded-[28px] border-2 bg-[#11151C] transition-shadow duration-300 ${
          expanded
            ? "border-[#38BDF8] shadow-[0_24px_56px_rgba(14,165,233,0.34),0_8px_22px_rgba(0,0,0,0.28)]"
            : "border-white/90 shadow-[0_18px_44px_rgba(11,18,25,0.22)]"
        }`}
      >
        <div className="relative aspect-[3/4.05] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.id}
              src={asset(current.image)}
              alt={`${currentCopy.title} — Dubraska Soto`}
              initial={{ opacity: 0.25, scale: 1.06 }}
              animate={{ opacity: 1, scale: expanded ? 1.04 : 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ objectPosition: current.objectPosition ?? "50% 18%" }}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </AnimatePresence>

          {/* Indicador superior táctil */}
          <div className="absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full border border-white/40 bg-black/42 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
            <Sparkles className="size-3 text-[#7DD3FC]" />
            <span>{expanded ? (lang === "es" ? "Abierto" : "Expanded") : (lang === "es" ? "Tocar" : "Tap")}</span>
          </div>

          {/* Degradado inferior editorial + información dentro de la foto */}
          <div
            className={`absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end px-4 pb-5 pt-20 text-center text-white transition-all duration-300 ${
              expanded
                ? "bg-gradient-to-t from-black/92 via-black/72 to-transparent"
                : "bg-gradient-to-t from-black/84 via-black/48 to-transparent"
            }`}
          >
            <h3 className="m-0 text-[20px] font-light leading-[1.12] tracking-[-0.02em] text-white drop-shadow-sm">
              {currentCopy.title.split(" ").slice(0, -1).join(" ")}{" "}
              <strong className="font-bold">{currentCopy.title.split(" ").slice(-1)[0]}</strong>
            </h3>

            <motion.div
              initial={false}
              animate={{
                maxHeight: expanded ? 220 : 62,
                opacity: expanded ? 1 : 0.9,
              }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden"
            >
              <TypewriterText
                key={`${current.id}-${lang}`}
                start={seen}
                speed={10}
                delayMs={40}
                segments={[{ text: currentCopy.description }]}
                className="text-[11.5px] leading-[1.42] text-white/92"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Abanico de cartas estilo Card Hand Gallery (ruixen.ui/card-hand-gallery) */}
      <div className="relative z-10 -mt-7 flex w-full items-end justify-center px-2 pt-3 pb-2">
        <div className="relative flex h-[132px] w-full max-w-[396px] items-end justify-center">
          {CONTENT_ITEMS.map((item, idx) => {
            const center = (CONTENT_ITEMS.length - 1) / 2;
            const offset = idx - center;
            const angle = offset * 8.5;
            const translateX = offset * 52;
            const translateY = Math.abs(offset) * 7.5;
            const isAct = idx === activeIdx;

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={item[lang].title}
                onClick={() => handleSelect(idx)}
                animate={{
                  rotate: angle,
                  x: translateX,
                  y: isAct ? translateY - 16 : translateY,
                  scale: isAct ? 1.1 : 0.96,
                }}
                whileHover={{ y: translateY - 18, scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                style={{ zIndex: isAct ? 30 : 10 + idx }}
                className={`absolute bottom-0 h-[108px] w-[78px] cursor-pointer overflow-hidden rounded-[16px] border-2 bg-[#11151C] p-0 shadow-[0_10px_24px_rgba(11,18,25,0.22)] focus:outline-none ${
                  isAct ? "border-[#38BDF8] ring-2 ring-[#7DD3FC]/60" : "border-white/90"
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

      {/* Botón Liquid Metal "Dale clic" fiel a strip_04 */}
      <div className="mt-5 flex flex-col items-center gap-2">
        <LiquidMetalButton variant="dark" size="md" onClick={handleNext}>
          <span className="font-light">{t.btnTapClick.split(" ")[0]}</span>
          <strong className="font-bold">{t.btnTapClick.split(" ").slice(1).join(" ")}</strong>
        </LiquidMetalButton>
        <p className="m-0 text-center text-[10.5px] font-medium text-[#0B1219]/50">{t.contentTapHint}</p>
      </div>
    </div>
  );
}
