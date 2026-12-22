import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, X } from "lucide-react";
import { NAV_ITEMS, type Lang } from "@/data/dubraska";

interface SkyLiquidNavbarProps {
  lang: Lang;
  active?: boolean;
  onToggleLang: () => void;
  onNavigatePolas: () => void;
}

/**
 * Navbar Liquid Glass Azul Cielo (21st.dev · gughigug/liquid-glass-navbar):
 * - En portada: cápsula de vidrio líquido azul cielo + selector ES / EN a la derecha.
 * - Al bajar a las demás secciones: se esconde en una bola circular azul cielo con ícono de flecha
 *   ubicada en la ESQUINA SUPERIOR IZQUIERDA; al tocarla despliega todas las opciones.
 */
export function SkyLiquidNavbar({ lang, active: isMainActive = true, onToggleLang, onNavigatePolas }: SkyLiquidNavbarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const lastY = useRef(0);

  useEffect(() => {
    if (!isMainActive) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const pastCover = y > 310;

      if (pastCover && y > lastY.current + 3) {
        setCollapsed(true);
        setMenuOpen(false);
      } else if (!pastCover) {
        setCollapsed(false);
      }
      lastY.current = y;

      let cur = "inicio";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          cur = item.id;
        }
      }
      setActive(cur);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const syncRaf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(syncRaf);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [isMainActive]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => setCollapsed(true), 420);
    }
  };

  const quickBarItems = [NAV_ITEMS[0], NAV_ITEMS[1], NAV_ITEMS[2], NAV_ITEMS[3]];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-[460px] px-3 pt-[max(env(safe-area-inset-top),46px)]">
      <div className="flex items-center justify-between gap-2">
        {/* Esquina izquierda: Barra Liquid Glass azul cielo en portada -> Bola con flecha al bajar */}
        <div className="pointer-events-auto relative flex min-w-0 items-center">
          <AnimatePresence mode="wait" initial={false}>
            {!collapsed ? (
              <motion.nav
                key="sky-bar"
                aria-label="Navegación principal"
                initial={{ opacity: 0, scale: 0.9, x: -8 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.75, x: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="du-liquid-glass relative flex items-center gap-0.5 rounded-full p-1"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-3 top-[1.5px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
                />
                {quickBarItems.map((item) => {
                  const isAct = active === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goTo(item.id)}
                      className={`relative z-10 cursor-pointer whitespace-nowrap rounded-full border-0 bg-transparent px-2.5 py-1.5 text-[10.5px] font-medium transition-colors ${
                        isAct ? "font-semibold text-white" : "text-[#0B2239]/85 hover:text-[#0B1219]"
                      }`}
                    >
                      {isAct && (
                        <motion.span
                          layoutId="du-sky-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 30 }}
                          className="absolute inset-0 -z-10 rounded-full border border-white/80 bg-gradient-to-b from-[#60C5FF] via-[#2AA8F4] to-[#0284C7] shadow-[0_4px_12px_rgba(2,132,199,0.42),inset_0_1px_2px_rgba(255,255,255,0.75)]"
                        />
                      )}
                      {lang === "es" ? item.es : item.en}
                    </button>
                  );
                })}
                <button
                  type="button"
                  aria-label={menuOpen ? "Cerrar menú" : "Más secciones"}
                  onClick={() => setMenuOpen((v) => !v)}
                  className="du-sky-orb ml-0.5 grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-white transition active:scale-90"
                >
                  {menuOpen ? (
                    <X className="size-3.5" strokeWidth={2.5} />
                  ) : (
                    <ArrowDownRight className="size-3.5" strokeWidth={2.5} />
                  )}
                </button>
              </motion.nav>
            ) : (
              /* Bola azul cielo con ícono de flecha fija en la esquina izquierda */
              <motion.button
                key="sky-orb"
                type="button"
                aria-label={menuOpen ? "Cerrar menú" : "Abrir menú de navegación"}
                onClick={() => setMenuOpen((v) => !v)}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="du-sky-orb group relative grid size-11 cursor-pointer place-items-center rounded-full text-white transition-transform hover:scale-105 active:scale-92"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -inset-1 rounded-full border border-[#38BDF8]/65 opacity-80"
                />
                {menuOpen ? (
                  <X className="size-4.5" strokeWidth={2.5} />
                ) : (
                  <ArrowUpRight
                    className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.5}
                  />
                )}
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Esquina superior derecha: Botón Inglés / Español (estilo pill iOS fiel al PDF y referencia) */}
        <button
          type="button"
          onClick={onToggleLang}
          aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
          className="du-liquid-glass pointer-events-auto relative flex h-8 w-[64px] shrink-0 cursor-pointer items-center justify-between rounded-full px-1.5 text-[10px] font-bold tracking-[0.04em] text-[#0B2239] transition active:scale-95"
        >
          <span
            className={`relative z-10 w-6 text-center transition-colors ${
              lang === "es" ? "text-white" : "text-[#0B2239]/65"
            }`}
          >
            ES
          </span>
          <span
            className={`relative z-10 w-6 text-center transition-colors ${
              lang === "en" ? "text-white" : "text-[#0B2239]/65"
            }`}
          >
            EN
          </span>
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 520, damping: 32 }}
            className="absolute top-[3px] bottom-[3px] w-[27px] rounded-full border border-white/80 bg-gradient-to-b from-[#60C5FF] to-[#0284C7] shadow-[0_2px_8px_rgba(2,132,199,0.4)]"
            style={{ left: lang === "es" ? "3px" : "33px" }}
          />
        </button>
      </div>

      {/* Menú desplegable Liquid Glass azul cielo alineado desde la esquina izquierda */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="du-liquid-glass pointer-events-auto mt-2.5 w-[250px] overflow-hidden rounded-3xl p-2"
          >
            <ul className="m-0 grid list-none grid-cols-2 gap-1 p-0">
              {NAV_ITEMS.map((item) => {
                const isAct = active === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => goTo(item.id)}
                      className={`w-full cursor-pointer rounded-2xl border-0 px-3 py-2 text-left text-[12px] font-semibold transition-all ${
                        isAct
                          ? "bg-gradient-to-r from-[#38BDF8] to-[#0284C7] text-white shadow-sm"
                          : "bg-white/40 text-[#0B2239] hover:bg-white/80"
                      }`}
                    >
                      {lang === "es" ? item.es : item.en}
                    </button>
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigatePolas();
                  }}
                  className="w-full cursor-pointer rounded-2xl border border-[#0EA5E9]/35 bg-[#E0F2FE]/85 px-3 py-2 text-left text-[12px] font-bold text-[#0369A1] transition hover:bg-white"
                >
                  ✦ Polas
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
