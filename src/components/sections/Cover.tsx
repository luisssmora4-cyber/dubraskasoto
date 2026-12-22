import { motion } from "framer-motion";
import { COPY, type Lang } from "@/data/dubraska";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { asset } from "@/lib/utils";

interface CoverProps {
  lang: Lang;
}

/**
 * Portada (`#inicio`):
 * Fiel a strip_01 de MEDIA KIT DUBRASKA SOTO.pdf:
 * - Fondo blanco editorial que funde suavemente hacia el azul cielo de ¿Quién soy?.
 * - Tipografía monumental MEDIA / KIT 27 detrás del recorte limpio extraído del PSB.
 * - Texto inferior escrito estilo typewriter + número 27 animado desde 0.
 */
export function Cover({ lang }: CoverProps) {
  const t = COPY[lang];

  return (
    <section
      id="inicio"
      aria-label="Portada Media Kit Dubraska Soto 2027"
      className="relative flex min-h-[700px] w-full flex-col justify-between overflow-hidden pt-20 pb-6"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 64%, #EAF6FF 86%, #DCEFFF 100%)",
      }}
    >
      {/* Capa tipográfica gigante MEDIA / KIT 27 detrás de Dubraska */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[104px] z-10 flex flex-col px-3 select-none"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full items-center justify-between text-[112px] font-semibold leading-[0.84] tracking-[-0.045em] text-[#E6E9ED]"
        >
          <span>M</span>
          <span>E</span>
          <span>D</span>
          <span>I</span>
          <span>A</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 flex w-full items-baseline justify-between text-[112px] font-semibold leading-[0.84] tracking-[-0.045em] text-[#E6E9ED]"
        >
          <span className="tracking-[-0.05em]">KIT</span>
          <CountUpNumber target={27} start durationMs={1250} className="font-semibold text-[#E6E9ED]" />
        </motion.div>
      </div>

      {/* Recorte limpio de Dubraska extraído directamente del PSB original */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 1.02 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto mt-10 flex w-full justify-center"
      >
        <img
          src={asset("assets/psb/cover_cutout.webp")}
          alt="Dubraska Soto — Portada Media Kit 2027"
          draggable={false}
          className="w-[82%] max-w-[356px] object-contain drop-shadow-[0_14px_30px_rgba(11,18,25,0.08)]"
        />

        {/* Fundido suave azul cielo en la base del recorte exacto al PDF */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(180deg, rgba(220,239,255,0) 0%, rgba(220,239,255,0.68) 54%, #DCEFFF 100%)",
          }}
        />

        {/* Etiqueta editorial centrada sobre el fundido inferior */}
        <div className="absolute inset-x-4 bottom-8 z-30 text-center">
          <TypewriterText
            key={`cover-${lang}`}
            start
            speed={20}
            delayMs={260}
            segments={[
              { text: `${t.coverLine1}\n`, bold: true },
              { text: t.coverLine2, bold: false },
            ]}
            boldClass="font-semibold tracking-[0.04em] text-white drop-shadow-[0_1px_8px_rgba(11,34,57,0.52)]"
            lightClass="font-medium tracking-[0.03em] text-white/95 drop-shadow-[0_1px_8px_rgba(11,34,57,0.48)]"
            className="text-[11.5px] leading-[1.45]"
          />
        </div>
      </motion.div>
    </section>
  );
}
