import { useEffect, useState } from "react";
import { COPY, type Lang } from "@/data/dubraska";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { asset } from "@/lib/utils";

interface CoverProps {
  lang: Lang;
  active?: boolean;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * Portada (`#inicio`):
 * - Al cargar el enlace ocupa 100% de la pantalla (100svh) mostrando ÚNICAMENTE la fotografía de
 *   Dubraska en grande, centrada y sin texto (¿Quién soy? queda oculto debajo hasta deslizar).
 * - Apenas se hace un poco de scroll (0 -> 220 px), la foto vuelve suave a su escala editorial
 *   normal mientras aparece detrás "MEDIA / KIT 27", el subtítulo y empieza todo a fluir.
 * - Degradado blanco -> azul cielo (#DCEFFF) 100% continuo sin ningún corte (fiel a strip_01.pdf).
 * - Al tocar la foto se abre completa sin info ni marco.
 */
export function Cover({ lang, active = true, onOpenPhoto }: CoverProps) {
  const t = COPY[lang];
  const [progress, setProgress] = useState(0);
  const [textTriggered, setTextTriggered] = useState(false);

  useEffect(() => {
    if (!active) return;
    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const p = Math.max(0, Math.min(1, y / 220));
      setProgress(p);
      if (p > 0.16) setTextTriggered(true);
    };
    // Sincronizar al volver desde otra vista (tras restauración de scroll)
    const raf = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
    };
  }, [active]);

  // Curva suave ease-out: al cargar 100% foto protagonista grande -> al deslizar escala editorial PDF
  const eased = 1 - Math.pow(1 - progress, 2.2);
  const photoScale = 1.44 - eased * 0.44; // 1.44 (grande full-screen inicial) -> 1.0 (normal PDF)
  const photoY = (1 - eased) * 52;
  const textOpacity = Math.max(0, Math.min(1, (progress - 0.06) / 0.58));
  const textScale = 0.93 + eased * 0.07;

  return (
    <section
      id="inicio"
      aria-label="Portada Media Kit Dubraska Soto 2027"
      className="relative h-[calc(100svh+260px)] w-full"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 34%, #EAF6FF 56%, #DCEFFF 72%, #DCEFFF 100%)",
      }}
    >
      {/* Escenario sticky a pantalla completa (100svh): al cargar solo se ve su foto grande */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-start overflow-hidden pt-[214px]">
        {/* Capa tipográfica gigante MEDIA / KIT 27 detrás de Dubraska (oculta al inicio, emerge al deslizar) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[96px] z-10 flex flex-col px-3 select-none will-change-transform"
          style={{
            opacity: textOpacity,
            transform: `scale(${textScale.toFixed(3)}) translate3d(0, ${((1 - eased) * 18).toFixed(1)}px, 0)`,
            transition: "opacity 120ms linear",
          }}
        >
          <div className="flex w-full items-center justify-between text-[110px] font-semibold leading-[0.84] tracking-[-0.045em] text-[#E4E8EE]">
            <span>M</span>
            <span>E</span>
            <span>D</span>
            <span>I</span>
            <span>A</span>
          </div>

          <div className="mt-2 flex w-full items-baseline justify-between text-[110px] font-semibold leading-[0.84] tracking-[-0.045em] text-[#E4E8EE]">
            <span className="tracking-[-0.05em]">KIT</span>
            <CountUpNumber
              target={27}
              start={textTriggered}
              durationMs={1050}
              className="font-semibold text-[#E4E8EE]"
            />
          </div>
        </div>

        {/* Fotografía centrada de Dubraska con fundido inferior integrado (cero corte contra el azul) */}
        <div
          className="relative z-20 mx-auto flex w-full justify-center will-change-transform"
          style={{
            transform: `translate3d(0, ${photoY.toFixed(1)}px, 0) scale(${photoScale.toFixed(3)})`,
            transformOrigin: "50% 34%",
          }}
        >
          <button
            type="button"
            onClick={() => onOpenPhoto("assets/psb/cover_full.jpg", "Dubraska Soto")}
            aria-label="Ver foto de portada completa"
            className="flex w-full cursor-pointer justify-center border-0 bg-transparent p-0 focus:outline-none"
          >
            <img
              src={asset("assets/psb/cover_cutout.webp")}
              alt="Dubraska Soto — Portada Media Kit 2027"
              draggable={false}
              className="w-[96%] max-w-[430px] object-contain"
            />
          </button>
        </div>

        {/* Subtítulo editorial centrado sobre el fundido de los hombros (aparece al deslizar) */}
        <div
          className="pointer-events-none relative z-30 -mt-14 px-4 text-center"
          style={{
            opacity: textOpacity,
            transform: `translate3d(0, ${((1 - eased) * 12).toFixed(1)}px, 0)`,
          }}
        >
          <TypewriterText
            key={`cover-${lang}`}
            start={textTriggered}
            speed={12}
            delayMs={60}
            segments={[
              { text: `${t.coverLine1}\n`, bold: true },
              { text: t.coverLine2, bold: false },
            ]}
            boldClass="font-semibold tracking-[0.04em] text-white drop-shadow-[0_1px_8px_rgba(11,34,57,0.52)]"
            lightClass="font-medium tracking-[0.03em] text-white/95 drop-shadow-[0_1px_8px_rgba(11,34,57,0.48)]"
            className="text-[11.5px] leading-[1.45]"
          />
        </div>

        {/* Degradado continuo inferior hacia #DCEFFF (idéntico al fondo externo: cero línea) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-32"
          style={{
            background:
              "linear-gradient(180deg, rgba(220,239,255,0) 0%, rgba(220,239,255,0.68) 58%, #DCEFFF 100%)",
          }}
        />
      </div>
    </section>
  );
}
