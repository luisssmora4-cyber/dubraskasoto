import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { BRANDS, COPY, type BrandEntry, type Lang } from "@/data/dubraska";
import { TitleTypeReveal } from "@/components/ui/TypewriterText";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface BrandsSectionProps {
  lang: Lang;
}

/**
 * 3 · Mis marcas (`#mis-marcas`):
 * - Inspirado en 21st.dev · shadcnui-blocks/logo-cloud-15 (fiel a strip_04).
 * - 3 filas de logos reales (53 marcas) con movimiento continuo más lento y colores oficiales.
 * - Al presionar cualquier logo se abre una fotografía editorial grande de Dubraska
 *   con el logo pequeño de esa marca en la parte inferior.
 */
export function BrandsSection({ lang }: BrandsSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.14);
  const [selectedBrand, setSelectedBrand] = useState<BrandEntry | null>(null);
  const t = COPY[lang];

  const row1 = BRANDS.filter((b) => b.row === 1);
  const row2 = BRANDS.filter((b) => b.row === 2);
  const row3 = BRANDS.filter((b) => b.row === 3);

  const renderRow = (list: BrandEntry[], reverse: boolean, durSec: number) => {
    const doubled = [...list, ...list];
    return (
      <div
        className="relative w-full overflow-hidden py-1.5"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)",
        }}
      >
        <div
          className={reverse ? "marquee-brands-row-rev" : "marquee-brands-row"}
          style={{ ["--row-dur" as string]: `${durSec}s` }}
        >
          {doubled.map((brand, idx) => (
            <button
              key={`${brand.slug}-${idx}`}
              type="button"
              onClick={() => setSelectedBrand(brand)}
              aria-label={`${brand.name}`}
              className="group mx-2 flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-transparent bg-white/75 px-3 transition-all duration-200 hover:scale-108 hover:border-[#38BDF8]/55 hover:bg-[#F0F9FF] hover:shadow-[0_6px_18px_rgba(14,165,233,0.16)] active:scale-95"
            >
              <img
                src={asset(`assets/logos/${brand.slug}.svg`)}
                alt={idx < list.length ? brand.name : ""}
                loading="lazy"
                draggable={false}
                className="h-8 w-auto max-w-[126px] object-contain"
              />
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      ref={ref}
      id="mis-marcas"
      aria-label={lang === "es" ? "Mis marcas" : "My brands"}
      className="relative z-10 w-full overflow-hidden bg-white px-4 pb-12 pt-8"
    >
      <TitleTypeReveal
        lightText={t.brandsTitleLight}
        boldText={t.brandsTitleBold}
        start={seen}
        className="text-[36px] leading-none"
      />

      {/* Caja estilo logo-cloud-15 fiel al borde fino redondeado de strip_04 */}
      <div className="relative mx-auto mt-8 w-full max-w-[412px] rounded-[26px] border border-[#0B1219]/22 bg-white px-2 pb-5 pt-7 shadow-[0_14px_38px_rgba(11,18,25,0.05)]">
        {/* Etiqueta superior centrada incrustada en el borde (exacta a logo-cloud-15) */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 text-center">
          <span className="bg-gradient-to-r from-[#0B1219] via-[#0284C7] to-[#0B1219] bg-clip-text text-[11px] font-semibold tracking-[-0.01em] text-transparent">
            {t.brandsBoxLabel}
          </span>
        </div>

        {/* 3 filas lentas con las 53 marcas reales */}
        <div className="flex flex-col gap-2">
          {renderRow(row1, false, 64)}
          {renderRow(row2, true, 70)}
          {renderRow(row3, false, 66)}
        </div>
      </div>

      {/* Modal foto editorial grande de Dubraska + logo pequeño abajo al presionar cualquier marca */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedBrand && (
              <motion.div
                key="brand-photo-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                role="dialog"
                aria-modal="true"
                aria-label={selectedBrand.name}
                onClick={() => setSelectedBrand(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-[#06101A]/82 p-4 backdrop-blur-lg"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 12 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[372px] overflow-hidden rounded-[28px] border border-[#BAE6FD]/45 bg-white shadow-[0_28px_72px_rgba(0,0,0,0.52)]"
                >
                  <button
                    type="button"
                    aria-label={t.close}
                    onClick={() => setSelectedBrand(null)}
                    className="absolute right-3 top-3 z-20 grid size-9 cursor-pointer place-items-center rounded-full border border-white/50 bg-black/48 text-white backdrop-blur-md transition hover:bg-[#0284C7]"
                  >
                    <X className="size-4.5" />
                  </button>

                  {/* Foto grande editorial de Dubraska */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#11151C]">
                    <img
                      src={asset(selectedBrand.photo)}
                      alt={`${selectedBrand.name} — Dubraska Soto`}
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md">
                        <Sparkles className="size-3 text-[#7DD3FC]" />
                        {lang === "es" ? selectedBrand.categoryEs : selectedBrand.categoryEn}
                      </span>
                      <p className="mt-1 m-0 text-[12.5px] font-medium text-white/95">
                        {lang === "es" ? selectedBrand.photoCaptionEs : selectedBrand.photoCaptionEn}
                      </p>
                    </div>
                  </div>

                  {/* Logo pequeño oficial de la marca abajo */}
                  <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#F0F9FF] via-white to-[#F0F9FF] px-5 py-3.5">
                    <img
                      src={asset(`assets/logos/${selectedBrand.slug}.svg`)}
                      alt={selectedBrand.name}
                      className="h-8 w-auto max-w-[155px] object-contain"
                    />
                    <span className="text-right text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0369A1]/75">
                      {t.brandsModalSub}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
