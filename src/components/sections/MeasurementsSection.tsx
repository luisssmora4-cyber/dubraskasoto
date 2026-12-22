import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Hand, X } from "lucide-react";
import { COPY, MEASUREMENTS_LEFT, MEASUREMENTS_RIGHT, type Lang } from "@/data/dubraska";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface MeasurementsSectionProps {
  lang: Lang;
  onOpenPolas: () => void;
  onOpenPhoto: (src: string, alt?: string) => void;
}

type ActiveCard = "left" | "right" | null;

/**
 * 4 · Mis medidas (`#mis-medidas`):
 * - Degradado blanco -> azul cielo suave -> blanco 100% continuo sin ningún corte (fiel a strip_04/05/06).
 * - "M I S" se escribe + "MEDIDAS" en durazno deslizándose detrás del recorte en silla (clic abre foto pura).
 * - 2 fotos inferiores corregidas exactamente al PDF con borde metálico azul cielo (metal-upgrade) + badge Tocar.
 * - Al tocar cualquiera de las 2 fotos: se agranda en pantalla y automáticamente aparecen sus medidas
 *   contando desde 0, con la `×` en la esquina superior derecha para cerrar.
 * - Botón Liquid Metal "Polas" debajo.
 */
export function MeasurementsSection({ lang, onOpenPolas, onOpenPhoto }: MeasurementsSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  const [activeCard, setActiveCard] = useState<ActiveCard>(null);
  const t = COPY[lang];

  useEffect(() => {
    if (!activeCard) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCard(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeCard]);

  return (
    <section
      ref={ref}
      id="mis-medidas"
      aria-label={lang === "es" ? "Mis medidas" : "My measurements"}
      className="relative z-10 w-full overflow-hidden pb-12 pt-14"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F1F8FD 13%, #E5F3FA 46%, #EAF5FB 74%, #F7FBFE 90%, #FFFFFF 100%)",
      }}
    >
      {/* Palabra "M I S" escribiéndose */}
      <div className="relative z-10 text-center">
        <TypewriterText
          key={`mis-pre-${lang}`}
          start={seen}
          speed={50}
          delayMs={60}
          segments={[{ text: t.measuresPre }]}
          className="text-[22px] font-light tracking-[0.72em] text-[#F9C784]"
        />
      </div>

      {/* Palabra gigante "MEDIDAS" moviéndose de derecha a izquierda detrás de la silla */}
      <div
        aria-hidden
        className="pointer-events-none relative z-0 -mt-1 overflow-hidden select-none"
      >
        <div className="marquee-word-rtl flex items-center gap-12 text-[124px] font-semibold leading-[0.86] tracking-[-0.03em] text-[#FDD8A4]">
          <span>{t.measuresMarqueeWord}</span>
          <span>{t.measuresMarqueeWord}</span>
          <span>{t.measuresMarqueeWord}</span>
          <span>{t.measuresMarqueeWord}</span>
        </div>
      </div>

      {/* Recorte limpio de Dubraska en la silla superpuesto sobre MEDIDAS (ampliable pura al tocar) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={seen ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 -mt-[78px] flex w-full justify-center overflow-hidden px-1"
      >
        <button
          type="button"
          onClick={() => onOpenPhoto("assets/psb/medidas_chair_full.jpg", "Dubraska Soto — Editorial")}
          aria-label="Ver fotografía en silla completa"
          className="flex w-full cursor-pointer justify-center border-0 bg-transparent p-0 focus:outline-none"
        >
          <img
            src={asset("assets/psb/medidas_chair_cutout.webp")}
            alt="Dubraska Soto — Editorial Mis Medidas"
            loading="lazy"
            draggable={false}
            className="w-[106%] max-w-none translate-x-[4%] object-contain drop-shadow-[0_18px_32px_rgba(11,18,25,0.12)]"
          />
        </button>
      </motion.div>

      {/* 2 Tarjetas de medidas exactas al PDF con borde metálico azul cielo (metal-upgrade) */}
      <div className="relative z-20 -mt-12 grid grid-cols-2 gap-3 px-4">
        {/* Tarjeta izquierda */}
        <motion.button
          type="button"
          onClick={() => setActiveCard("left")}
          aria-expanded={activeCard === "left"}
          aria-label={lang === "es" ? "Ampliar foto y ver cintura, cadera y altura" : "Expand photo and view waist, hips and height"}
          whileTap={{ scale: 0.97 }}
          className="du-upgrade-sky-border cursor-pointer border-0 bg-transparent text-left focus:outline-none"
        >
          <div className="relative aspect-[3/4.35] w-full overflow-hidden rounded-[23.5px] bg-[#E8EFF4]">
            <img
              src={asset("assets/psb/medidas_card_left.jpg")}
              alt="Dubraska Soto — Medidas"
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.04]"
            />

            {/* Pequeño botón/ícono de tocar en esquina superior derecha */}
            <span className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/88 px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#0369A1] shadow-md backdrop-blur-md">
              <Hand className="size-3" strokeWidth={2.4} />
              <span>{t.measuresTapBadge}</span>
            </span>
          </div>
        </motion.button>

        {/* Tarjeta derecha */}
        <motion.button
          type="button"
          onClick={() => setActiveCard("right")}
          aria-expanded={activeCard === "right"}
          aria-label={lang === "es" ? "Ampliar foto y ver busto, jean y camisa" : "Expand photo and view bust, jeans and top"}
          whileTap={{ scale: 0.97 }}
          className="du-upgrade-sky-border cursor-pointer border-0 bg-transparent text-left focus:outline-none"
        >
          <div className="relative aspect-[3/4.35] w-full overflow-hidden rounded-[23.5px] bg-[#E8EFF4]">
            <img
              src={asset("assets/psb/medidas_card_right.jpg")}
              alt="Dubraska Soto — Tallas"
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.04]"
            />

            {/* Pequeño botón/ícono de tocar en esquina superior derecha */}
            <span className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/88 px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#0369A1] shadow-md backdrop-blur-md">
              <Hand className="size-3" strokeWidth={2.4} />
              <span>{t.measuresTapBadge}</span>
            </span>
          </div>
        </motion.button>
      </div>

      {/* Indicación sutil + Botón Liquid Metal "Polas" */}
      <div className="relative z-20 mt-5 flex flex-col items-center gap-3 px-4">
        <p className="m-0 text-center text-[11px] font-medium text-[#0B2239]/55">{t.measuresHint}</p>
        <LiquidMetalButton variant="sky" size="md" onClick={onOpenPolas}>
          <Camera className="size-4 text-[#0284C7]" />
          <span>{t.btnPolas}</span>
        </LiquidMetalButton>
      </div>

      {/* Modal ampliado al tocar cualquiera de las 2 fotos: foto grande + info automática + X arriba a la derecha */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeCard && (
              <motion.div
                key="medida-expanded-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                role="dialog"
                aria-modal="true"
                aria-label={lang === "es" ? "Medidas oficiales" : "Official measurements"}
                onClick={() => setActiveCard(null)}
                className="fixed inset-0 z-[125] flex items-center justify-center bg-black/88 p-4 backdrop-blur-lg"
              >
                {/* Botón X siempre visible en esquina superior derecha */}
                <button
                  type="button"
                  aria-label={t.close}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveCard(null);
                  }}
                  className="fixed right-4 top-12 z-[135] grid size-10 cursor-pointer place-items-center rounded-full border border-white/35 bg-black/55 text-white backdrop-blur-md transition hover:bg-white/25 active:scale-92"
                >
                  <X className="size-5" strokeWidth={2.2} />
                </button>

                <motion.div
                  initial={{ opacity: 0, scale: 0.86, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 12 }}
                  transition={{ type: "spring", stiffness: 340, damping: 26 }}
                  onClick={(e) => e.stopPropagation()}
                  className="du-upgrade-sky-border w-full max-w-[392px]"
                  data-open="true"
                >
                  <div className="relative aspect-[3/4.35] w-full overflow-hidden rounded-[23.5px] bg-[#E8EFF4]">
                    <img
                      src={asset(
                        activeCard === "left"
                          ? "assets/psb/medidas_card_left.jpg"
                          : "assets/psb/medidas_card_right.jpg",
                      )}
                      alt="Dubraska Soto — Medidas"
                      draggable={false}
                      className="h-full w-full object-cover object-top"
                    />

                    {/* Info aparece automáticamente con degradado suave y contadores animados desde 0 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.36, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end bg-gradient-to-t from-[#06121D]/90 via-[#06121D]/55 to-transparent px-6 pb-6 pt-24 text-white"
                    >
                      <div className="space-y-2.5">
                        {activeCard === "left"
                          ? MEASUREMENTS_LEFT.map((m) => (
                              <div key={m.labelEs} className="flex items-baseline justify-between gap-4">
                                <span className="text-[22px] font-light tracking-[-0.015em] text-white/95">
                                  {lang === "es" ? m.labelEs : m.labelEn}
                                </span>
                                <CountUpNumber
                                  target={m.num}
                                  decimals={m.decimals}
                                  useComma={m.comma && lang === "es"}
                                  start
                                  durationMs={850}
                                  className="text-[26px] font-extrabold text-white"
                                />
                              </div>
                            ))
                          : MEASUREMENTS_RIGHT.map((m) => (
                              <div key={m.labelEs} className="flex items-baseline justify-between gap-4">
                                <span className="text-[22px] font-light tracking-[-0.015em] text-white/95">
                                  {lang === "es" ? m.labelEs : m.labelEn}
                                </span>
                                {"textValue" in m ? (
                                  <span className="text-[26px] font-extrabold text-white">{m.textValue}</span>
                                ) : (
                                  <CountUpNumber
                                    target={m.num}
                                    decimals={m.decimals}
                                    start
                                    durationMs={850}
                                    className="text-[26px] font-extrabold text-white"
                                  />
                                )}
                              </div>
                            ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
