import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Lock, MessageCircle, ShieldAlert, Sparkles } from "lucide-react";
import { CONTACT, COPY, PRICING_ITEMS, type Lang } from "@/data/dubraska";
import { PricingPlanTilt } from "@/components/ui/PricingPlanTilt";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { asset } from "@/lib/utils";

interface PrivatePricingPageProps {
  lang: Lang;
  unlocked: boolean;
  onBack: () => void;
  onToggleLang: () => void;
}

/**
 * Página externa privada de Precios (`#/tarifas`):
 * - Bloqueada si no se validó el código OTP (2027).
 * - Máxima protección web anti-copia / anti-impresión / desenfoque ante pérdida de foco o PrintScreen + marca de agua sutil.
 * - Fondo: foto de Dubraska con efecto blur para lectura nítida.
 * - Tarjetas vovalopuh13/pricing-plan-tilt en azul cielo con ligera transparencia.
 * - 10 tarifas 100% reales tal como las envió Dubraska, con mensaje distinto de WhatsApp por botón.
 */
export function PrivatePricingPage({ lang, unlocked, onBack, onToggleLang }: PrivatePricingPageProps) {
  const [privacyShield, setPrivacyShield] = useState(false);
  const t = COPY[lang];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  // Blindaje web de privacidad: bloquea clic derecho, atajos de impresión/captura y desenfoca si pierde foco
  useEffect(() => {
    if (!unlocked) return;

    const triggerShield = () => {
      setPrivacyShield(true);
      window.setTimeout(() => setPrivacyShield(false), 1800);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (
        e.key === "PrintScreen" ||
        ((e.metaKey || e.ctrlKey) && (k === "p" || k === "s" || k === "c" || (e.shiftKey && ["3", "4", "5", "s"].includes(k))))
      ) {
        e.preventDefault();
        triggerShield();
      }
    };

    const onVisibility = () => {
      if (document.hidden) setPrivacyShield(true);
      else window.setTimeout(() => setPrivacyShield(false), 320);
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [unlocked]);

  if (!unlocked) {
    return (
      <div className="flex min-h-[100svh] w-full flex-col items-center justify-center bg-gradient-to-b from-[#071625] via-[#0B2239] to-[#06101B] px-6 text-center text-white">
        <div className="grid size-16 place-items-center rounded-full border border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#7DD3FC]">
          <Lock className="size-7" />
        </div>
        <h1 className="mt-5 text-2xl font-bold">{t.pricesLockedTitle}</h1>
        <p className="mt-2 max-w-[320px] text-sm text-white/75">{t.pricesLockedDesc}</p>
        <div className="mt-6">
          <LiquidMetalButton variant="sky" size="md" onClick={onBack}>
            <ArrowLeft className="size-4" />
            <span>{t.pricesBack}</span>
          </LiquidMetalButton>
        </div>
      </div>
    );
  }

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className="private-pricing-root no-capture relative min-h-[100svh] w-full overflow-x-clip bg-[#071625] pb-16 pt-[max(env(safe-area-inset-top),50px)] text-white"
    >
      {/* Fondo: foto editorial de Dubraska con efecto blur para lectura impecable */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={asset("assets/psb/precios_floral_alt.jpg")}
          alt=""
          className="h-full w-full scale-110 object-cover object-center blur-[16px] brightness-[0.42] saturate-[1.05]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,22,38,0.62) 0%, rgba(7,26,44,0.52) 45%, rgba(5,16,28,0.78) 100%)",
          }}
        />
      </div>

      {/* Marca de agua discreta anti-difusión */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-around overflow-hidden opacity-[0.06] select-none"
      >
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="-rotate-12 whitespace-nowrap text-center text-[15px] font-black tracking-[0.38em] text-[#BAE6FD]"
          >
            {t.pricesConfidential} · DUBRASKA SOTO · {t.pricesConfidential}
          </div>
        ))}
      </div>

      {/* Contenido principal */}
      <div className="relative z-20 mx-auto w-full max-w-[460px] px-4">
        {/* Barra superior */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7DD3FC]/35 bg-[#081F33]/75 px-3.5 py-2 text-[12px] font-semibold text-[#E0F2FE] backdrop-blur-md transition hover:border-[#38BDF8]"
          >
            <ArrowLeft className="size-3.5" />
            <span>{t.pricesBack}</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/40 bg-[#0EA5E9]/20 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#BAE6FD]">
              <ShieldAlert className="size-3 text-[#38BDF8]" />
              <span>Privado</span>
            </span>
            <button
              type="button"
              onClick={onToggleLang}
              className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-md"
            >
              {lang === "es" ? "EN" : "ES"}
            </button>
          </div>
        </div>

        {/* Cabecera Tarifario */}
        <div className="mt-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7DD3FC]/40 bg-[#38BDF8]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#BAE6FD]">
            <Sparkles className="size-3 text-[#7DD3FC]" />
            <span>Dubraska Soto · 2027</span>
          </span>
          <h1 className="mt-2.5 m-0 text-[28px] font-black tracking-[-0.03em] text-white">{t.pricesPageTitle}</h1>
          <p className="mt-1.5 text-[12px] text-[#BAE6FD]/80">{t.pricesPageSub}</p>
        </div>

        {/* 10 Tarjetas reales PricingPlanTilt en azul cielo */}
        <div className="mt-6 space-y-4">
          {PRICING_ITEMS.map((item, idx) => {
            const copy = item[lang];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: Math.min(idx * 0.055, 0.45) }}
              >
                <PricingPlanTilt featured={item.featured}>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.16em] ${
                        item.featured
                          ? "bg-gradient-to-r from-[#38BDF8] to-[#0284C7] text-white"
                          : "border border-[#7DD3FC]/35 bg-[#38BDF8]/15 text-[#BAE6FD]"
                      }`}
                    >
                      {item.featured && <Sparkles className="size-2.5" />}
                      <span>{copy.badge}</span>
                    </span>
                    <span className="text-[10px] font-semibold text-[#BAE6FD]/70">(bss€)</span>
                  </div>

                  <h2 className="mt-3 m-0 text-[18px] font-bold leading-snug text-white">{copy.title}</h2>

                  {/* Precio con conteo desde 0 */}
                  <div className="mt-2 flex flex-wrap items-baseline gap-2">
                    {item.priceNum !== undefined ? (
                      <>
                        <span className="text-[32px] font-black leading-none tracking-[-0.03em] text-[#E0F2FE]">
                          <CountUpNumber target={item.priceNum} suffix={item.priceSuffix ?? "$"} start durationMs={1000} />
                        </span>
                        {item.secondaryPriceNum !== undefined && (
                          <span className="text-[18px] font-bold text-[#7DD3FC]">
                            /{" "}
                            <CountUpNumber
                              target={item.secondaryPriceNum}
                              suffix={item.priceSuffix ?? "$"}
                              start
                              durationMs={1150}
                            />
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-[22px] font-extrabold text-[#7DD3FC]">{copy.priceNote}</span>
                    )}
                  </div>
                  <p className="mt-1 m-0 text-[11.5px] font-medium text-[#BAE6FD]/82">{copy.priceNote}</p>

                  <ul className="mt-3.5 mb-0 list-none space-y-1.5 p-0 text-[12px] text-white/88">
                    {copy.details.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#38BDF8]/25 text-[#7DD3FC]">
                          <Check className="size-2.5" strokeWidth={3} />
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Botón Liquid Metal con mensaje WhatsApp DISTINTO por cada servicio */}
                  <div className="mt-4">
                    <LiquidMetalButton
                      variant={item.featured ? "sky" : "dark"}
                      size="sm"
                      wrapperClassName="w-full"
                      href={CONTACT.whatsappUrl(copy.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="size-3.5" />
                      <span>{copy.ctaLabel}</span>
                      <ArrowUpRight className="size-3.5" />
                    </LiquidMetalButton>
                  </div>
                </PricingPlanTilt>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Escudo de privacidad instantáneo si detecta pérdida de foco / intento de captura */}
      {privacyShield && (
        <div className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#06121E]/95 px-6 text-center backdrop-blur-2xl">
          <Lock className="size-10 text-[#38BDF8]" />
          <p className="mt-3 text-base font-bold text-white">{t.pricesConfidential}</p>
        </div>
      )}
    </div>
  );
}
