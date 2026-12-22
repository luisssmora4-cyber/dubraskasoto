import { useEffect, useRef } from "react";
import { BRANDS } from "@/data/dubraska";
import { asset } from "@/lib/utils";

/**
 * Cinta de logos en blanco y negro para ¿Quién soy? (exacta al efecto de RangoT4):
 * - Los mejores logos reales de Dubraska en blanco y negro (monocromáticos).
 * - El logo del centro cobra mayor nitidez y contraste; los extremos se desvanecen.
 * - Al tocar o pasar el cursor encima, la cinta se pausa y el logo se agranda.
 */
export function ClientsBwMarquee() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topBrands = BRANDS.filter((b) => b.featuredBw);
  const items = [...topBrands, ...topBrands];

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    let raf = 0;
    let visible = false;

    const loop = () => {
      if (!visible) {
        raf = 0;
        return;
      }
      const r = root.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const half = Math.max(1, r.width / 2);

      root.querySelectorAll<HTMLElement>("[data-bw-logo]").forEach((el) => {
        const hovered = el.parentElement?.matches(":hover");
        if (hovered) {
          el.style.opacity = "1";
          el.style.filter = "grayscale(100%) contrast(1.45) brightness(0.85)";
          return;
        }
        const b = el.getBoundingClientRect();
        const d = Math.min(1, Math.abs(b.left + b.width / 2 - cx) / half);
        const k = Math.pow(1 - d, 1.25);
        el.style.opacity = String(0.24 + 0.76 * k);
        el.style.filter = "grayscale(100%) contrast(1.3) brightness(0.92)";
      });
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
      else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(root);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden py-2"
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
      }}
      aria-label="Marcas principales"
    >
      <div className="marquee-bw-track">
        {items.map((b, idx) => (
          <div
            key={`${b.slug}-${idx}`}
            className="group flex h-12 shrink-0 cursor-pointer items-center px-5"
            aria-hidden={idx >= topBrands.length}
            title={idx < topBrands.length ? b.name : undefined}
          >
            <img
              data-bw-logo
              src={asset(`assets/logos/${b.logoFile}`)}
              alt={idx < topBrands.length ? b.name : ""}
              loading="lazy"
              draggable={false}
              className="h-8 w-auto max-w-[116px] origin-center object-contain transition-transform duration-300 ease-out group-hover:scale-[1.22]"
              style={{ filter: "grayscale(100%) contrast(1.3) brightness(0.92)" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
