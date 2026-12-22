import { Images, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { COPY, type Lang } from "@/data/dubraska";
import { TitleTypeReveal, TypewriterText } from "@/components/ui/TypewriterText";
import { ClientsBwMarquee } from "@/components/ui/ClientsBwMarquee";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface AboutProps {
  lang: Lang;
  onOpenMore: () => void;
  onOpenPortfolio: () => void;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * 1 · ¿Quién soy? (`#quien-soy`):
 * - Posicionado más arriba en continuidad directa sobre #DCEFFF (cero cortes con la portada).
 * - Biografía con escritura ágil rápida y más margen para destacar la foto grande de su rostro.
 * - Al tocar la foto se abre completa sin info ni marco.
 * - Cinta de logos reales oficiales en blanco y negro (efecto RangoT4).
 */
export function About({ lang, onOpenMore, onOpenPortfolio, onOpenPhoto }: AboutProps) {
  const [ref, seen] = useInView<HTMLElement>(0.08);
  const t = COPY[lang];

  return (
    <section
      ref={ref}
      id="quien-soy"
      aria-label={lang === "es" ? "Quién soy" : "Who am I"}
      className="relative z-20 -mt-[170px] scroll-mt-14 w-full overflow-hidden px-3 pb-10 pt-3"
      style={{
        background:
          "linear-gradient(180deg, #DCEFFF 0%, #E7F5FF 36%, #FFFDF8 80%, #FFFFFF 100%)",
      }}
    >
      {/* Título ¿QUIÉN SOY? más arriba y negro puro fiel al PDF */}
      <TitleTypeReveal
        lightText={t.aboutTitleLight}
        boldText={t.aboutTitleBold}
        start={seen}
        className="text-[36px] leading-none"
      />

      {/* Biografía principal más arriba y escritura rápida */}
      <div className="mx-auto mt-3 max-w-[398px] px-2 text-center text-[#0B1219]">
        <TypewriterText
          key={`about-lead-${lang}`}
          start={seen}
          speed={3.5}
          delayMs={60}
          segments={t.aboutLead}
          boldClass="font-bold text-[#0B1219]"
          lightClass="font-normal text-[#0B1219]/84"
          className="text-[13.5px] leading-[1.44] tracking-[-0.01em]"
        />
      </div>

      {/* Cuadrado grande de la fotografía editorial de su rostro (fiel a strip_02, ampliable pura al tocar) */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={seen ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-5 w-full max-w-[424px] overflow-hidden rounded-[26px] border border-white/85 bg-[#1B1917] shadow-[0_20px_50px_rgba(11,18,25,0.16)]"
      >
        <button
          type="button"
          onClick={() => onOpenPhoto("assets/psb/quien_soy_main.jpg", "Dubraska Soto")}
          aria-label="Ver fotografía completa"
          className="block aspect-[1/1.15] w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus:outline-none"
        >
          <img
            src={asset("assets/psb/quien_soy_main.jpg")}
            alt="Dubraska Soto — Retrato Beauty Close-Up"
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 hover:scale-[1.03]"
          />
        </button>
      </motion.div>

      {/* Cinta de logos reales oficiales en blanco y negro */}
      <div className="mx-auto mt-5 w-full">
        <ClientsBwMarquee />
      </div>

      {/* Botones Liquid Metal: Conoce más de mí + Ver portafolio */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <LiquidMetalButton variant="sky" size="md" onClick={onOpenMore}>
          <Sparkles className="size-3.5 text-[#0284C7]" />
          <span>{t.btnKnowMore}</span>
        </LiquidMetalButton>

        <LiquidMetalButton variant="dark" size="md" onClick={onOpenPortfolio}>
          <Images className="size-3.5 text-[#7DD3FC]" />
          <span>{t.btnPortfolio}</span>
        </LiquidMetalButton>
      </div>
    </section>
  );
}
