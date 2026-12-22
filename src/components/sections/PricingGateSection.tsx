import { motion } from "framer-motion";
import { KeyRound, Lock } from "lucide-react";
import { CONTACT, COPY, type Lang } from "@/data/dubraska";
import { TitleTypeReveal, TypewriterText } from "@/components/ui/TypewriterText";
import { QuartoOtpInput } from "@/components/ui/QuartoOtpInput";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface PricingGateSectionProps {
  lang: Lang;
  onUnlockPricing: () => void;
}

/**
 * 5 · Mis precios (`#mis-precios`):
 * - Fiel a strip_06 y strip_07:
 *   1) Fotografía floral inicial de Dubraska con animación editorial de aparición.
 *   2) Luego emerge el cuadro traslúcido "MIS PRECIOS" explicando que se reserva los precios
 *      por privacidad e invitando a presionar "Obtener código".
 *   3) 4 cuadros transparentes animados (codeandchill/quarto-otp-input) con animación de error
 *      y éxito (código de prueba: 2027) que al acertar abren la página externa bloqueada de tarifas.
 *   4) Botón Liquid Metal "Obtener código" directo al WhatsApp de Dubraska.
 */
export function PricingGateSection({ lang, onUnlockPricing }: PricingGateSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.15);
  const t = COPY[lang];

  return (
    <section
      ref={ref}
      id="mis-precios"
      aria-label={lang === "es" ? "Mis precios" : "My rates"}
      className="relative z-10 w-full overflow-hidden bg-white px-4 pb-12 pt-4"
    >
      {/* Contenedor fotográfico principal con aparición cinematográfica */}
      <div className="relative mx-auto w-full max-w-[404px] overflow-hidden rounded-[28px] bg-[#FAF8F9] shadow-[0_20px_54px_rgba(11,18,25,0.12)]">
        <motion.div
          initial={{ opacity: 0, scale: 1.07, filter: "blur(10px)" }}
          animate={seen ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
        >
          <img
            src={asset("assets/psb/precios_floral.jpg")}
            alt="Dubraska Soto — Tarifario Privado"
            loading="lazy"
            draggable={false}
            className="block h-[595px] w-full object-cover object-[50%_18%]"
          />
        </motion.div>

        {/* Cuadro traslúcido MIS PRECIOS que aparece después de la foto (fiel a strip_06 / strip_07) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={seen ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 -mt-[296px] mx-2.5 mb-2.5 overflow-hidden rounded-[24px] border border-white/80 bg-white/62 px-4 pb-5 pt-5 backdrop-blur-xl shadow-[0_12px_36px_rgba(11,18,25,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.9)]"
        >
          <div className="mb-1.5 flex justify-center">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/40 bg-[#E0F2FE]/80 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
              <Lock className="size-2.5" />
              <span>{lang === "es" ? "Acceso privado" : "Private access"}</span>
            </span>
          </div>

          <TitleTypeReveal
            lightText={t.pricesTitleLight}
            boldText={t.pricesTitleBold}
            start={seen}
            className="text-[31px] leading-none"
          />

          <div className="mx-auto mt-2.5 max-w-[320px] text-center">
            <TypewriterText
              key={`prices-msg-${lang}`}
              start={seen}
              speed={11}
              delayMs={550}
              segments={[{ text: t.pricesPrivacyMsg }]}
              className="text-[11.8px] leading-[1.42] text-[#0B1219]/82"
            />
          </div>

          {/* 4 cuadros OTP transparentes (codeandchill/quarto-otp-input) */}
          <div className="mt-4">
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
