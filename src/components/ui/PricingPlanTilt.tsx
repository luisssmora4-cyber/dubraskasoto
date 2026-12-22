import { type ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface PricingPlanTiltProps {
  children: ReactNode;
  featured?: boolean;
  className?: string;
}

/**
 * Pricing Plan Tilt en azul cielo (21st.dev · vovalopuh13/pricing-plan-tilt):
 * Inclinación 3D real al tacto/cursor + brillo radial azul cielo + transparencia sutil
 * para dejar entrever el fondo blur de Dubraska + haz azul cielo en tarjetas destacadas.
 */
export function PricingPlanTilt({ children, featured = false, className }: PricingPlanTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const updatePointer = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const py = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 13,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  return (
    <div
      style={{ perspective: "950px" }}
      onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
      onMouseLeave={reset}
      onTouchMove={(e) => {
        if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={reset}
    >
      <div
        ref={cardRef}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-3px) scale(1.012)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)",
          transition: tilt.active ? "transform 85ms ease-out" : "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative rounded-[24px] p-[1.5px]",
          featured
            ? "du-sky-beam-border shadow-[0_18px_46px_rgba(14,165,233,0.34)]"
            : "bg-gradient-to-b from-[#BAE6FD]/65 via-white/30 to-[#38BDF8]/35 shadow-[0_14px_34px_rgba(7,25,41,0.32)]",
          className,
        )}
      >
        {/* Fondo ligeramente transparente (poco) en paleta azul cielo nocturno editorial */}
        <div
          className={cn(
            "relative overflow-hidden rounded-[22.5px] p-5 backdrop-blur-xl",
            featured
              ? "bg-gradient-to-b from-[#08253B]/80 via-[#0B1E30]/84 to-[#081624]/88"
              : "bg-gradient-to-b from-[#0B1D2E]/74 via-[#0A1826]/78 to-[#07131E]/82",
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[22.5px] transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(125,211,252,0.28), rgba(56,189,248,0.08) 45%, transparent 72%)`,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#BAE6FD]/80 to-transparent"
          />
          <div className="relative z-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
