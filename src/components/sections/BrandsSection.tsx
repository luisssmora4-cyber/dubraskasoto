import { useMemo } from "react";
import { BRANDS, COPY, type Lang } from "@/data/dubraska";
import { TitleTypeReveal } from "@/components/ui/TypewriterText";
import { BrandSphere3D, type SphereBrandNode } from "@/components/ui/BrandSphere3D";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface BrandsSectionProps {
  lang: Lang;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * 3 · Mis marcas (`#mis-marcas`):
 * - Esfera 3D interactiva (tonyzebastian/img-sphere) con los 34 logos reales oficiales
 *   flotando directamente en 3D SIN círculo blanco.
 * - Al presionar cualquier logo se abre la fotografía grande de Dubraska sin texto ni marco,
 *   siempre con la `×` visible en la esquina superior derecha.
 */
export function BrandsSection({ lang, onOpenPhoto }: BrandsSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  const t = COPY[lang];

  const sphereItems = useMemo<SphereBrandNode[]>(
    () =>
      BRANDS.map((b) => ({
        id: b.slug,
        src: asset(`assets/logos/${b.logoFile}`),
        alt: b.name,
        title: b.name,
      })),
    [],
  );

  const handleSelectBrand = (node: SphereBrandNode) => {
    const found = BRANDS.find((b) => b.slug === node.id);
    if (found) {
      onOpenPhoto(found.photo, found.name);
    }
  };

  return (
    <section
      ref={ref}
      id="mis-marcas"
      aria-label={lang === "es" ? "Mis marcas" : "My brands"}
      className="relative z-10 w-full overflow-hidden bg-white px-3 pb-6 pt-8"
    >
      <TitleTypeReveal
        lightText={t.brandsTitleLight}
        boldText={t.brandsTitleBold}
        start={seen}
        className="text-[36px] leading-none"
      />

      <p className="mt-2.5 mb-1 text-center text-[11.5px] font-medium text-[#0B1219]/58">
        {t.brandsBoxLabel}
      </p>

      {/* Esfera 3D interactiva (img-sphere) con logos reales más grandes sin círculo blanco */}
      <div className="relative -mx-3 flex items-center justify-center overflow-hidden py-1">
        <BrandSphere3D
          items={sphereItems}
          containerSize={388}
          sphereRadius={162}
          baseLogoWidth={96}
          autoRotate
          autoRotateSpeed={0.28}
          onSelect={handleSelectBrand}
        />
      </div>
    </section>
  );
}
