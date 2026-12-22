import { useEffect, useRef, useState } from "react";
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
  hasOverlayAbove?: boolean;
  onClose: () => void;
  onOpenPortfolio: () => void;
  onOpenPhoto: (src: string, alt?: string) => void;
}

interface ScrollParagraphProps {
  text: string;
  scrollRoot: HTMLDivElement | null;
  canStart: boolean;
  onDone: () => void;
}

/**
 * Cada párrafo se escribe rápido SOLO cuando el usuario baja hasta él y el anterior terminó
 * (nunca varios párrafos escribiéndose al mismo tiempo).
 */
function ScrollTypeParagraph({ text, scrollRoot, canStart, onDone }: ScrollParagraphProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { root: scrollRoot, threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [scrollRoot]);

  const active = canStart && visible;

  return (
    <div
      ref={ref}
      className="rounded-[22px] border border-white/85 bg-white/82 p-4 shadow-[0_8px_24px_rgba(14,165,233,0.08)] backdrop-blur-sm"
    >
      <TypewriterText
        start={active}
        speed={3.2}
        delayMs={40}
        segments={[{ text }]}
        onDone={onDone}
        className="text-[13px] leading-[1.52] text-[#0B1219]/88"
      />
    </div>
  );
}

/**
 * Pestaña "Conoce más de mí":
 * - Fotografía diferente editorial (`about_more.jpg`) ampliable completa pura al tocar.
 * - Párrafos escritos rápido de forma secuencial a medida que el usuario desliza hacia abajo.
 */
export function AboutMoreModal({
  open,
  lang,
  hasOverlayAbove = false,
  onClose,
  onOpenPortfolio,
  onOpenPhoto,
}: AboutMoreModalProps) {
  const t = COPY[lang];
  const [scrollRoot, setScrollRoot] = useState<HTMLDivElement | null>(null);
  const [unlockedStep, setUnlockedStep] = useState(0);

  useEffect(() => {
    if (open) setUnlockedStep(0);
  }, [open, lang]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !hasOverlayAbove) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, hasOverlayAbove, onClose]);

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
            ref={setScrollRoot}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="du-scroll relative block h-full w-full max-w-[460px] overflow-y-auto px-5 pb-14 pt-[max(env(safe-area-inset-top),52px)]"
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

            {/* Fotografía diferente editorial (ampliable pura al presionar) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mx-auto mt-5 w-full shrink-0 overflow-hidden rounded-[26px] border border-white/90 bg-[#1B1917] shadow-[0_20px_48px_rgba(11,18,25,0.16)]"
            >
              <button
                type="button"
                onClick={() => onOpenPhoto("assets/psb/about_more.jpg", "Dubraska Soto")}
                aria-label="Ver foto completa"
                className="block aspect-[3/3.65] w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus:outline-none"
              >
                <img
                  src={asset("assets/psb/about_more.jpg")}
                  alt="Dubraska Soto — Diseñadora de moda y modelo"
                  className="block h-full w-full object-cover object-[50%_14%]"
                />
              </button>
            </motion.div>

            {/* Información restante: cada párrafo se escribe rápido uno por uno al bajar */}
            <div className="mt-6 space-y-4 text-left text-[#0B1219]">
              {t.aboutMoreParagraphs.map((para, idx) => (
                <ScrollTypeParagraph
                  key={`more-${lang}-${idx}`}
                  text={para}
                  scrollRoot={scrollRoot}
                  canStart={open && idx <= unlockedStep}
                  onDone={() => setUnlockedStep((step) => Math.max(step, idx + 1))}
                />
              ))}
            </div>

            <div className="mt-7 flex justify-center gap-3">
              <LiquidMetalButton
                variant="dark"
                size="md"
                onClick={onOpenPortfolio}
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
