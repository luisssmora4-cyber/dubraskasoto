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
}

/**
 * 1 · ¿Quién soy? (`#quien-soy`):
 * - Título escrito estilo logo-cloud-15 + PC.
 * - Biografía con efecto typewriter ágil (exacta al PDF).
 * - Fotografía cuadrada redondeada editorial del PDF (`quien_soy_main.jpg`).
 * - Cinta de logos principales en blanco y negro (efecto RangoT4).
 * - Botones Liquid Metal ("Conoce más de mí" y "Ver portafolio").
 */
export function About({ lang, onOpenMore, onOpenPortfolio }: AboutProps) {
  const [ref, seen] = useInView<HTMLElement>(0.15);
  const t = COPY[lang];

  return (
    <section
      ref={ref}
      id="quien-soy"
      aria-label={lang === "es" ? "Quién soy" : "Who am I"}
      className="relative z-10 w-full overflow-hidden px-5 pb-12 pt-4"
      style={{
        background:
          "linear-gradient(180deg, #DCEFFF 0%, #E7F5FF 34%, #FFFDF8 78%, #FFFFFF 100%)",
      }}
    >
      {/* Título ¿QUIÉN SOY? */}
      <TitleTypeReveal
        lightText={t.aboutTitleLight}
        boldText={t.aboutTitleBold}
        start={seen}
        className="text-[36px] leading-none"
      />

      {/* Biografía principal con TypewriterText ágil */}
      <div className="mx-auto mt-5 max-w-[392px] text-center text-[#0B1219]">
        <TypewriterText
          key={`about-lead-${lang}`}
          start={seen}
          speed={9}
          delayMs={180}
          segments={t.aboutLead}
          boldClass="font-bold text-[#0B1219]"
          lightClass="font-normal text-[#0B1219]/84"
          className="text-[13.8px] leading-[1.48] tracking-[-0.01em]"
        />
      </div>

      {/* Fotografía editorial cuadrada redondeada fiel a strip_02 */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={seen ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-7 w-full max-w-[392px] overflow-hidden rounded-[26px] border border-white/85 bg-[#1B1917] shadow-[0_20px_50px_rgba(11,18,25,0.16)]"
      >
        <div className="aspect-[1/1.04] w-full overflow-hidden">
          <img
            src={asset("assets/psb/quien_soy_main.jpg")}
            alt="Dubraska Soto — Retrato Beauty Close-Up"
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover object-[50%_24%] transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      </motion.div>

      {/* Cinta de logos en blanco y negro (efecto RangoT4 con las mejores marcas de Dubraska) */}
      <div className="mx-auto mt-6 w-full">
        <ClientsBwMarquee />
      </div>

      {/* Botones Liquid Metal: Conoce más de mí + Ver portafolio */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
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
