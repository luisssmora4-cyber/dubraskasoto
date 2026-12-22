import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { COPY, type Lang } from "@/data/dubraska";
import { TitleTypeReveal, TypewriterText } from "@/components/ui/TypewriterText";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { asset } from "@/lib/utils";

interface AboutMoreModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onOpenPortfolio: () => void;
}

/**
 * Pestaña "Conoce más de mí":
 * Mismo estilo editorial azul cielo/blanco de ¿Quién soy?, pero con una fotografía diferente
 * de Dubraska (`about_more.jpg`) y debajo los 3 párrafos restantes completos de su biografía.
 */
export function AboutMoreModal({ open, lang, onClose, onOpenPortfolio }: AboutMoreModalProps) {
  const t = COPY[lang];

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="about-more-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          role="dialog"
          aria-modal="true"
          aria-label={t.btnKnowMore}
          className="fixed inset-0 z-[92] flex justify-center bg-[#071522]/65 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="du-scroll relative block h-full w-full max-w-[460px] overflow-y-auto px-5 pb-12 pt-[max(env(safe-area-inset-top),52px)]"
            style={{
              background:
                "linear-gradient(180deg, #DCEFFF 0%, #EEF8FF 32%, #FFFDF8 72%, #FFFFFF 100%)",
            }}
          >
            {/* Cabecera fija */}
            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="du-liquid-glass inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold text-[#0B2239] transition active:scale-95"
              >
                <ArrowLeft className="size-3.5" />
                <span>{t.pricesBack}</span>
              </button>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                <Sparkles className="size-3" />
                <span>Dubraska Soto · Duby</span>
              </span>
            </div>

            <TitleTypeReveal
              lightText={lang === "es" ? "MÁS DE " : "MORE ABOUT "}
              boldText={lang === "es" ? "MÍ" : "ME"}
              start={open}
              className="text-[32px] leading-none"
            />

            {/* Fotografía diferente editorial (gala blanco) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mx-auto mt-5 w-full shrink-0 overflow-hidden rounded-[26px] border border-white/90 bg-[#1B1917] shadow-[0_20px_48px_rgba(11,18,25,0.16)]"
            >
              <div className="aspect-[3/3.6] w-full overflow-hidden">
                <img
                  src={asset("assets/psb/about_more.jpg")}
                  alt="Dubraska Soto — Diseñadora de moda y modelo"
                  className="block h-full w-full object-cover object-[50%_14%]"
                />
              </div>
            </motion.div>

            {/* Información restante completa de Dubraska */}
            <div className="mt-6 space-y-4 text-left text-[#0B1219]">
              {t.aboutMoreParagraphs.map((para, idx) => (
                <div
                  key={idx}
                  className="rounded-[22px] border border-white/85 bg-white/78 p-4 shadow-[0_8px_24px_rgba(14,165,233,0.08)] backdrop-blur-sm"
                >
                  <TypewriterText
                    key={`more-${lang}-${idx}`}
                    start={open}
                    speed={8}
                    delayMs={140 + idx * 450}
                    segments={[{ text: para }]}
                    className="text-[13px] leading-[1.54] text-[#0B1219]/88"
                  />
                </div>
              ))}
            </div>

            <div className="mt-7 flex justify-center gap-3">
              <LiquidMetalButton
                variant="dark"
                size="md"
                onClick={() => {
                  onClose();
                  onOpenPortfolio();
                }}
              >
                <span>{t.btnPortfolio}</span>
              </LiquidMetalButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
