import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Hand } from "lucide-react";
import { COPY, MEASUREMENTS_LEFT, MEASUREMENTS_RIGHT, type Lang } from "@/data/dubraska";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface MeasurementsSectionProps {
  lang: Lang;
  onOpenPolas: () => void;
}

/**
 * 4 · Mis medidas (`#mis-medidas`):
 * - "M I S" se escribe + palabra gigante "MEDIDAS" en durazno suave moviéndose de derecha a izquierda
 *   detrás del recorte editorial de Dubraska en la silla (exacto a strip_05).
 * - 2 fotos inferiores envueltas en borde metálico animado azul cielo (larsen66/metal-upgrade-button),
 *   con pequeño botón/ícono de tocar en la esquina superior derecha.
 * - Inicialmente solo se ven las fotos limpias; al tocar cada foto, se agranda un poco y revela
 *   las 6 medidas exactas (sin zapatos) con TODOS los números contándose de 0 al valor final.
 * - Incluye botón Liquid Metal "Polas" que lleva a la página estilo collage solo de sus Polas.
 */
export function MeasurementsSection({ lang, onOpenPolas }: MeasurementsSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.14);
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const t = COPY[lang];

  return (
    <section
      ref={ref}
      id="mis-medidas"
      aria-label={lang === "es" ? "Mis medidas" : "My measurements"}
      className="relative z-10 w-full overflow-hidden pb-12 pt-10"
      style={{
        background:
          "linear-gradient(180deg, #E8F5FC 0%, #EEF7FC 56%, #F6FAFC 82%, #FFFFFF 100%)",
      }}
    >
      {/* Palabra "M I S" escribiéndose */}
      <div className="relative z-10 text-center">
        <TypewriterText
          key={`mis-pre-${lang}`}
          start={seen}
          speed={65}
          delayMs={100}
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

      {/* Recorte limpio de Dubraska en la silla superpuesto sobre MEDIDAS */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={seen ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 -mt-[78px] flex w-full justify-center overflow-hidden px-1"
      >
        <img
          src={asset("assets/psb/medidas_chair_cutout.webp")}
          alt="Dubraska Soto — Editorial Mis Medidas"
          loading="lazy"
          draggable={false}
          className="w-[106%] max-w-none translate-x-[4%] object-contain drop-shadow-[0_18px_32px_rgba(11,18,25,0.12)]"
        />
      </motion.div>

      {/* 2 Tarjetas de medidas con borde metálico azul cielo (larsen66/metal-upgrade-button) */}
      <div className="relative z-20 -mt-12 grid grid-cols-2 gap-3 px-4">
        {/* Tarjeta izquierda: Cintura 60 / Cadera 90 / Altura 1,70 */}
        <motion.button
          type="button"
          onClick={() => setLeftOpen((v) => !v)}
          aria-expanded={leftOpen}
          aria-label={lang === "es" ? "Ver cintura, cadera y altura" : "Reveal waist, hips and height"}
          animate={{ scale: leftOpen ? 1.035 : 1 }}
          transition={{ type: "spring", stiffness: 340, damping: 24 }}
          data-open={leftOpen ? "true" : "false"}
          className="du-upgrade-sky-border cursor-pointer border-0 bg-transparent text-left focus:outline-none"
        >
          <div className="relative aspect-[3/4.35] w-full overflow-hidden rounded-[23.5px] bg-[#E8EFF4]">
            <img
              src={asset("assets/psb/medidas_card_left.jpg")}
              alt="Dubraska Soto — Medidas"
              loading="lazy"
              draggable={false}
              className={`h-full w-full object-cover object-[50%_14%] transition-transform duration-500 ${
                leftOpen ? "scale-[1.06]" : "scale-100"
              }`}
            />

            {/* Pequeño botón/ícono de tocar en esquina superior derecha */}
            <span
              className={`absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-white/80 px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.06em] shadow-md backdrop-blur-md transition-all ${
                leftOpen
                  ? "bg-[#0284C7] text-white"
                  : "bg-white/85 text-[#0369A1]"
              }`}
            >
              <Hand className="size-3" strokeWidth={2.4} />
              <span>{t.measuresTapBadge}</span>
            </span>

            {/* Info revelada solo al presionar, con números animados desde 0 */}
            <div
              className={`absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end bg-gradient-to-t from-[#081522]/88 via-[#081522]/52 to-transparent px-3.5 pb-4 pt-16 text-white transition-all duration-350 ${
                leftOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <div className="space-y-1.5">
                {MEASUREMENTS_LEFT.map((m) => (
                  <div key={m.labelEs} className="flex items-baseline justify-between gap-2">
                    <span className="text-[14px] font-light tracking-[-0.01em] text-white/95">
                      {lang === "es" ? m.labelEs : m.labelEn}
                    </span>
                    <CountUpNumber
                      target={m.num}
                      decimals={m.decimals}
                      useComma={m.comma && lang === "es"}
                      start={leftOpen}
                      durationMs={950}
                      className="text-[16px] font-extrabold text-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.button>

        {/* Tarjeta derecha: Busto 84 / Jean 3 / Camisa S */}
        <motion.button
          type="button"
          onClick={() => setRightOpen((v) => !v)}
          aria-expanded={rightOpen}
          aria-label={lang === "es" ? "Ver busto, jean y camisa" : "Reveal bust, jeans and top"}
          animate={{ scale: rightOpen ? 1.035 : 1 }}
          transition={{ type: "spring", stiffness: 340, damping: 24 }}
          data-open={rightOpen ? "true" : "false"}
          className="du-upgrade-sky-border cursor-pointer border-0 bg-transparent text-left focus:outline-none"
        >
          <div className="relative aspect-[3/4.35] w-full overflow-hidden rounded-[23.5px] bg-[#E8EFF4]">
            <img
              src={asset("assets/psb/medidas_card_right.jpg")}
              alt="Dubraska Soto — Tallas"
              loading="lazy"
              draggable={false}
              className={`h-full w-full object-cover object-[56%_14%] transition-transform duration-500 ${
                rightOpen ? "scale-[1.06]" : "scale-100"
              }`}
            />

            {/* Pequeño botón/ícono de tocar en esquina superior derecha */}
            <span
              className={`absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-white/80 px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.06em] shadow-md backdrop-blur-md transition-all ${
                rightOpen
                  ? "bg-[#0284C7] text-white"
                  : "bg-white/85 text-[#0369A1]"
              }`}
            >
              <Hand className="size-3" strokeWidth={2.4} />
              <span>{t.measuresTapBadge}</span>
            </span>

            {/* Info revelada solo al presionar, con números animados desde 0 */}
            <div
              className={`absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end bg-gradient-to-t from-[#081522]/88 via-[#081522]/52 to-transparent px-3.5 pb-4 pt-16 text-white transition-all duration-350 ${
                rightOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <div className="space-y-1.5">
                {MEASUREMENTS_RIGHT.map((m) => (
                  <div key={m.labelEs} className="flex items-baseline justify-between gap-2">
                    <span className="text-[14px] font-light tracking-[-0.01em] text-white/95">
                      {lang === "es" ? m.labelEs : m.labelEn}
                    </span>
                    {"textValue" in m ? (
                      <span className="text-[16px] font-extrabold text-white">{m.textValue}</span>
                    ) : (
                      <CountUpNumber
                        target={m.num}
                        decimals={m.decimals}
                        start={rightOpen}
                        durationMs={950}
                        className="text-[16px] font-extrabold text-white"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Indicación sutil + Botón Liquid Metal "Polas" (collage exclusivo solo polas) */}
      <div className="mt-5 flex flex-col items-center gap-3 px-4">
        <p className="m-0 text-center text-[11px] font-medium text-[#0B2239]/55">{t.measuresHint}</p>
        <LiquidMetalButton variant="sky" size="md" onClick={onOpenPolas}>
          <Camera className="size-4 text-[#0284C7]" />
          <span>{t.btnPolas}</span>
        </LiquidMetalButton>
      </div>
    </section>
  );
}
