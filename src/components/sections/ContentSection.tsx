import { COPY, type Lang } from "@/data/dubraska";
import { TitleTypeReveal } from "@/components/ui/TypewriterText";
import { CardHandGallery } from "@/components/ui/CardHandGallery";
import { useInView } from "@/hooks/useInView";

interface ContentSectionProps {
  lang: Lang;
}

/**
 * 2 · ¿Mi contenido? (`#mi-contenido`):
 * - Palabra gigante rosado claro "CONTENIDO" moviéndose continuamente de derecha a izquierda
 *   detrás del título (fiel a strip_03).
 * - CardHandGallery (ruixen.ui/card-hand-gallery) con foto principal más grande que al tocarse
 *   se agranda un poco más y muestra el detalle completo + abanico de las 6 categorías reales.
 */
export function ContentSection({ lang }: ContentSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.14);
  const t = COPY[lang];
  const word = t.contentMarqueeWord;

  return (
    <section
      ref={ref}
      id="mi-contenido"
      aria-label={lang === "es" ? "Mi contenido" : "My content"}
      className="relative z-10 w-full overflow-hidden bg-white pb-14 pt-12"
    >
      {/* Palabra CONTENIDO en rosado claro gigante moviéndose de derecha a izquierda */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-5 z-0 overflow-hidden select-none"
      >
        <div className="marquee-word-rtl flex items-center gap-10 text-[122px] font-light leading-none tracking-[0.02em] text-[#FADCF0]">
          <span>{word}</span>
          <span>{word}</span>
          <span>{word}</span>
          <span>{word}</span>
        </div>
      </div>

      {/* Título principal encima del marquee rosado */}
      <div className="relative z-10 px-4 pt-3">
        <TitleTypeReveal
          lightText={t.contentTitleLight}
          boldText={t.contentTitleBold}
          start={seen}
          className="text-[34px] leading-none"
        />
      </div>

      {/* Galería Card Hand Gallery interactiva */}
      <div className="relative z-10 mt-3 px-2">
        <CardHandGallery lang={lang} seen={seen} />
      </div>
    </section>
  );
}
