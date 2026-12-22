import { motion } from "framer-motion";
import { KeyRound } from "lucide-react";
import { CONTACT, COPY, type Lang } from "@/data/dubraska";
import { TitleTypeReveal, TypewriterText } from "@/components/ui/TypewriterText";
import { QuartoOtpInput } from "@/components/ui/QuartoOtpInput";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface PricingGateSectionProps {
  lang: Lang;
  onUnlockPricing: () => void;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * 5 · Mis precios (`#mis-precios`):
 * - Fiel a strip_06 y strip_07:
 *   1) Fotografía floral completa de Dubraska mostrando 100% su rostro, labios, mentón y cuello SIN cortes.
 *   2) El cuadro traslúcido "MIS PRECIOS" + 4 cuadros OTP transparentes se ubica debajo de su cuello,
 *      sobre sus hombros y manos florales, dejando su cara completamente libre.
 *   3) Al tocar la fotografía superior se abre completa pura sin marco ni info.
 */
export function PricingGateSection({ lang, onUnlockPricing, onOpenPhoto }: PricingGateSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  const t = COPY[lang];

  return (
    <section
      ref={ref}
      id="mis-precios"
      aria-label={lang === "es" ? "Mis precios" : "My rates"}
      className="relative z-10 w-full overflow-hidden bg-white px-3 pb-12 pt-2"
    >
      {/* Contenedor fotográfico vertical completo (rostro 100% visible arriba, caja OTP solo sobre las flores inferiores) */}
      <div className="relative mx-auto w-full max-w-[416px] overflow-hidden rounded-[28px] bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
          animate={seen ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
        >
          <button
            type="button"
            onClick={() => onOpenPhoto("assets/psb/precios_floral.jpg", "Dubraska Soto")}
            aria-label="Ver fotografía completa"
            className="block w-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
          >
            <img
              src={asset("assets/psb/precios_floral.jpg")}
              alt="Dubraska Soto — Tarifario Privado"
              loading="lazy"
              draggable={false}
              className="block h-[650px] w-full object-cover object-top"
            />
          </button>
        </motion.div>

        {/* Cuadro traslúcido MIS PRECIOS posicionado ABAJO (empieza debajo de su cuello, NUNCA tapa su rostro) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={seen ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 -mt-[236px] mx-2 mb-2 overflow-hidden rounded-[24px] border border-white/80 bg-white/62 px-4 pb-4 pt-4 backdrop-blur-xl shadow-[0_12px_36px_rgba(11,18,25,0.12),inset_0_1.5px_2px_rgba(255,255,255,0.9)]"
        >
          <TitleTypeReveal
            lightText={t.pricesTitleLight}
            boldText={t.pricesTitleBold}
            start={seen}
            className="text-[30px] leading-none"
          />

          <div className="mx-auto mt-2 max-w-[330px] text-center">
            <TypewriterText
              key={`prices-msg-${lang}`}
              start={seen}
              speed={4}
              delayMs={260}
              segments={[{ text: t.pricesPrivacyMsg }]}
              className="text-[11.5px] leading-[1.38] text-[#0B1219]/82"
            />
          </div>

          {/* 4 cuadros OTP transparentes (codeandchill/quarto-otp-input) */}
          <div className="mt-3.5">
            <QuartoOtpInput lang={lang} onUnlock={onUnlockPricing} />
          </div>
        </motion.div>
      </div>

      {/* Botón Liquid Metal "Obtener código" fiel a strip_07 */}
      <div className="mt-5 flex justify-center">
        <LiquidMetalButton
          variant="dark"
          size="md"
          href={CONTACT.whatsappUrl(
            lang === "es"
              ? "Hola Dubraska, vi tu Media Kit 2027 y me gustaría solicitar el código de acceso de 4 dígitos para consultar tus precios oficiales."
              : "Hi Dubraska, I saw your 2027 Media Kit and would like to request the 4-digit access code to view your official rate card.",
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <KeyRound className="size-3.5 text-[#7DD3FC]" />
          <span className="font-light">{t.btnGetCode.split(" ")[0]}</span>
          <strong className="font-bold">{t.btnGetCode.split(" ").slice(1).join(" ")}</strong>
        </LiquidMetalButton>
      </div>
    </section>
  );
}
