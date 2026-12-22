import { COPY, type Lang } from "@/data/dubraska";
import { TitleTypeReveal } from "@/components/ui/TypewriterText";
import { CardHandGallery } from "@/components/ui/CardHandGallery";
import { useInView } from "@/hooks/useInView";

interface ContentSectionProps {
  lang: Lang;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * 2 · ¿Mi contenido? (`#mi-contenido`):
 * - Palabra gigante rosado claro "CONTENIDO" deslizándose de derecha a izquierda detrás del título.
 * - Título negro puro editorial fiel al PDF (sin destello azul).
 * - CardHandGallery (ruixen.ui/card-hand-gallery adaptado a teléfono) sin botón "Dale clic".
 */
export function ContentSection({ lang, onOpenPhoto }: ContentSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  const t = COPY[lang];
  const word = t.contentMarqueeWord;

  return (
    <section
      ref={ref}
      id="mi-contenido"
      aria-label={lang === "es" ? "Mi contenido" : "My content"}
      className="relative z-10 w-full overflow-hidden bg-white pb-12 pt-10"
    >
      {/* Palabra CONTENIDO en rosado claro gigante moviéndose de derecha a izquierda */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-4 z-0 overflow-hidden select-none"
      >
        <div className="marquee-word-rtl flex items-center gap-10 text-[122px] font-light leading-none tracking-[0.02em] text-[#FADCF0]">
          <span>{word}</span>
          <span>{word}</span>
          <span>{word}</span>
          <span>{word}</span>
        </div>
      </div>

      {/* Título principal negro puro encima del marquee rosado */}
      <div className="relative z-10 px-4 pt-3">
        <TitleTypeReveal
          lightText={t.contentTitleLight}
          boldText={t.contentTitleBold}
          start={seen}
          className="text-[34px] leading-none"
        />
      </div>

      {/* Galería Card Hand Gallery interactiva */}
      <div className="relative z-10 mt-2 px-2">
        <CardHandGallery lang={lang} seen={seen} onOpenPhoto={onOpenPhoto} />
      </div>
    </section>
  );
}
