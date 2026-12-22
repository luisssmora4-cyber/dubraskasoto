import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { asset } from "@/lib/utils";

export interface PurePhotoLightboxProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

/**
 * Visor global de fotografía pura a pantalla completa:
 * Muestra ÚNICAMENTE la fotografía completa sin información, sin texto y sin marco,
 * siempre con el botón `×` presente en la esquina superior derecha.
 */
export function PurePhotoLightbox({
  src,
  alt = "Dubraska Soto",
  onClose,
  onPrev,
  onNext,
}: PurePhotoLightboxProps) {
  useEffect(() => {
    if (!src) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && onPrev) onPrev();
      else if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [src, onClose, onPrev, onNext]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {src && (
        <motion.div
          key="pure-photo-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={onClose}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/96 p-2 backdrop-blur-md"
        >
          {/* Botón X siempre visible en esquina superior derecha (respetando Isla Dinámica) */}
          <button
            type="button"
            aria-label="Cerrar"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="fixed right-4 top-12 z-[140] grid size-10 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-md transition hover:bg-white/25 active:scale-92"
          >
            <X className="size-5" strokeWidth={2.2} />
          </button>

          {onPrev && (
            <button
              type="button"
              aria-label="Anterior"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="fixed left-3 top-1/2 z-[140] grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/12 text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <ChevronLeft className="size-5" />
            </button>
          )}

          {/* Foto pura completa sin info ni marco */}
          <motion.img
            key={src}
            src={src.startsWith("http") || src.startsWith("./") || src.startsWith("/") ? src : asset(src)}
            alt={alt}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            draggable={false}
            className="max-h-[92svh] max-w-[96vw] select-none object-contain"
          />

          {onNext && (
            <button
              type="button"
              aria-label="Siguiente"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="fixed right-3 top-1/2 z-[140] grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/12 text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <ChevronRight className="size-5" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
