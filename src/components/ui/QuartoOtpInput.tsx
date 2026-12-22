import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { ACCESS_CODE, COPY, type Lang } from "@/data/dubraska";

interface QuartoOtpInputProps {
  lang: Lang;
  onUnlock: () => void;
}

/**
 * Quarto OTP Input (inspirado en 21st.dev · codeandchill/quarto-otp-input):
 * - 4 cuadros transparentes diseñados para teclado numérico móvil (`inputMode="numeric"`).
 * - Animación de entrada elástica por dígito, vibración + destello rojo al ser incorrecto,
 *   y onda azul cielo/esmeralda + confirmación al ingresar el código correcto (`2027`).
 */
export function QuartoOtpInput({ lang, onUnlock }: QuartoOtpInputProps) {
  const [digits, setDigits] = useState<string[]>(["", "", "", ""]);
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [shakeKey, setShakeKey] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const t = COPY[lang];

  const verify = (nextDigits: string[]) => {
    const code = nextDigits.join("");
    if (code.length < 4) {
      setStatus("idle");
      return;
    }
    if (code === ACCESS_CODE) {
      setStatus("success");
      window.setTimeout(() => {
        onUnlock();
        window.setTimeout(() => {
          setDigits(["", "", "", ""]);
          setStatus("idle");
        }, 150);
      }, 780);
    } else {
      setStatus("error");
      setShakeKey((k) => k + 1);
      window.setTimeout(() => {
        setDigits(["", "", "", ""]);
        setStatus("idle");
        inputRefs.current[0]?.focus();
      }, 900);
    }
  };

  const handleChange = (idx: number, raw: string) => {
    if (status === "success") return;
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[idx] = "";
      setDigits(next);
      setStatus("idle");
      return;
    }

    // Soporte pegar código completo de 4 dígitos
    if (cleaned.length > 1) {
      const slice = cleaned.slice(0, 4).split("");
      const next = ["", "", "", ""];
      slice.forEach((ch, i) => {
        next[i] = ch;
      });
      setDigits(next);
      const focusIdx = Math.min(3, slice.length);
      inputRefs.current[focusIdx]?.focus();
      verify(next);
      return;
    }

    const next = [...digits];
    next[idx] = cleaned;
    setDigits(next);
    if (idx < 3) {
      inputRefs.current[idx + 1]?.focus();
    }
    verify(next);
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      const next = [...digits];
      next[idx - 1] = "";
      setDigits(next);
      inputRefs.current[idx - 1]?.focus();
    }
  };

  useEffect(() => {
    return () => {};
  }, []);

  return (
    <div className="flex w-full flex-col items-center">
      <div
        key={shakeKey}
        className={`flex items-center justify-center gap-3 ${status === "error" ? "animate-otp-shake" : ""}`}
      >
        {digits.map((digit, idx) => {
          const filled = digit !== "";
          const borderClass =
            status === "success"
              ? "border-[#10B981] bg-[#ECFDF5]/65 text-[#047857] shadow-[0_0_24px_rgba(16,185,129,0.42)]"
              : status === "error"
                ? "border-[#EF4444] bg-[#FEF2F2]/65 text-[#B91C1C] shadow-[0_0_20px_rgba(239,68,68,0.35)]"
                : filled
                  ? "border-[#0EA5E9] bg-white/62 text-[#0B1219] shadow-[0_6px_22px_rgba(56,189,248,0.28)]"
                  : "border-[#38BDF8]/42 bg-white/44 text-[#0B1219] shadow-[0_4px_16px_rgba(11,18,25,0.08)]";

          return (
            <motion.div
              key={idx}
              animate={
                status === "success"
                  ? { scale: [1, 1.12, 1], y: [0, -5, 0] }
                  : filled
                    ? { scale: [0.92, 1.07, 1] }
                    : { scale: 1 }
              }
              transition={{ duration: 0.28, delay: status === "success" ? idx * 0.06 : 0 }}
              className="relative"
            >
              <input
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="one-time-code"
                maxLength={4}
                value={digit}
                aria-label={`Dígito ${idx + 1}`}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className={`h-[60px] w-[54px] rounded-[16px] border-2 text-center text-[24px] font-bold backdrop-blur-md transition-all duration-200 focus:border-[#0EA5E9] focus:bg-white/70 focus:outline-none focus:ring-4 focus:ring-[#38BDF8]/30 ${borderClass}`}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Estado de feedback animado (correcto / incorrecto) */}
      <div className="mt-3 flex min-h-[24px] items-center justify-center">
        <AnimatePresence mode="wait">
          {status === "error" && (
            <motion.span
              key="err"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2]/90 px-3 py-1 text-[11px] font-semibold text-[#B91C1C] shadow-xs"
            >
              <X className="size-3.5" strokeWidth={2.8} />
              <span>{t.pricesOtpError}</span>
            </motion.span>
          )}
          {status === "success" && (
            <motion.span
              key="ok"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE]/95 px-3.5 py-1 text-[11px] font-bold text-[#0369A1] shadow-xs"
            >
              <Check className="size-3.5 text-[#10B981]" strokeWidth={3} />
              <span>{t.pricesOtpSuccess}</span>
            </motion.span>
          )}
          {status === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[11px] font-medium text-[#0B1219]/65"
            >
              {t.pricesOtpHint}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
