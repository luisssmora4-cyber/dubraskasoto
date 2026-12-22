import { useEffect, useState } from "react";
import { Smartphone } from "lucide-react";
import { type Lang } from "@/data/dubraska";
import { SkyLiquidNavbar } from "@/components/ui/SkyLiquidNavbar";
import { DuAssistant } from "@/components/ui/DuAssistant";
import { PurePhotoLightbox } from "@/components/ui/PurePhotoLightbox";
import { Cover } from "@/components/sections/Cover";
import { About } from "@/components/sections/About";
import { ContentSection } from "@/components/sections/ContentSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { MeasurementsSection } from "@/components/sections/MeasurementsSection";
import { PricingGateSection } from "@/components/sections/PricingGateSection";
import { ContactsSection } from "@/components/sections/ContactsSection";
import { AboutMoreModal } from "@/components/views/AboutMoreModal";
import { PortfolioModal } from "@/components/views/PortfolioModal";
import { PolasPage } from "@/components/views/PolasPage";
import { PrivatePricingPage } from "@/components/views/PrivatePricingPage";

type RouteView = "main" | "tarifas" | "polas";
const UNLOCK_KEY = "dubraska_tarifas_unlocked_2027";

function parseRoute(): RouteView {
  if (typeof window === "undefined") return "main";
  const h = window.location.hash.toLowerCase();
  if (h.startsWith("#/tarifas")) return "tarifas";
  if (h.startsWith("#/polas")) return "polas";
  return "main";
}

export default function App() {
  const [lang, setLang] = useState<Lang>("es");
  const [route, setRoute] = useState<RouteView>(parseRoute);
  const [pricingUnlocked, setPricingUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(UNLOCK_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [moreOpen, setMoreOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [purePhoto, setPurePhoto] = useState<{ src: string; alt?: string } | null>(null);

  const isInIframe = typeof window !== "undefined" && window.self !== window.top;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onHash = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (next: RouteView) => {
    setRoute(next);
    if (next === "main") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } else {
      window.location.hash = `#/${next}`;
    }
  };

  const handleUnlockPricing = () => {
    try {
      sessionStorage.setItem(UNLOCK_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setPricingUnlocked(true);
    navigate("tarifas");
  };

  const handleJumpSection = (id: string) => {
    if (route !== "main") {
      navigate("main");
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openPurePhoto = (src: string, alt?: string) => setPurePhoto({ src, alt });
  const toggleLang = () => setLang((l) => (l === "es" ? "en" : "es"));

  // Ruta dedicada: Página externa bloqueada de Tarifas
  if (route === "tarifas") {
    return (
      <div className="min-h-[100svh] w-full bg-[#06121E]">
        <div className="mx-auto min-h-[100svh] w-full max-w-[460px] shadow-[0_0_80px_rgba(0,0,0,0.5)]">
          <PrivatePricingPage
            lang={lang}
            unlocked={pricingUnlocked}
            onBack={() => navigate("main")}
            onToggleLang={toggleLang}
          />
        </div>
      </div>
    );
  }

  // Ruta dedicada: Página Collage Exclusiva de Polas
  if (route === "polas") {
    return (
      <div className="min-h-[100svh] w-full bg-[#E8F4FC]">
        <div className="mx-auto min-h-[100svh] w-full max-w-[460px] bg-white shadow-[0_0_60px_rgba(14,165,233,0.12)]">
          <PolasPage lang={lang} onBack={() => navigate("main")} onToggleLang={toggleLang} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[100svh] w-full bg-gradient-to-b from-[#EAF5FF] via-[#F2F8FD] to-[#E6F3FF]">
      {/* Botón discreto solo visible en PC fuera del simulador para abrir el iPhone 17 Pro Max */}
      {!isInIframe && (
        <a
          href="./simulador.html"
          className="du-liquid-glass fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold text-[#0B2239] no-underline transition hover:scale-105 md:inline-flex"
        >
          <Smartphone className="size-4 text-[#0284C7]" />
          <span>{lang === "es" ? "Ver en iPhone 17 Pro Max" : "Open iPhone 17 Pro Max"}</span>
        </a>
      )}

      {/* Marco Mobile-First 100% formato teléfono */}
      <div className="relative mx-auto min-h-[100svh] w-full max-w-[460px] overflow-x-clip bg-white shadow-[0_0_80px_rgba(14,165,233,0.14)]">
        <SkyLiquidNavbar
          lang={lang}
          onToggleLang={toggleLang}
          onNavigatePolas={() => navigate("polas")}
        />

        <main>
          <Cover lang={lang} onOpenPhoto={openPurePhoto} />
          <About
            lang={lang}
            onOpenMore={() => setMoreOpen(true)}
            onOpenPortfolio={() => setPortfolioOpen(true)}
            onOpenPhoto={openPurePhoto}
          />
          <ContentSection lang={lang} onOpenPhoto={openPurePhoto} />
          <BrandsSection lang={lang} onOpenPhoto={openPurePhoto} />
          <MeasurementsSection
            lang={lang}
            onOpenPolas={() => navigate("polas")}
            onOpenPhoto={openPurePhoto}
          />
          <PricingGateSection
            lang={lang}
            onUnlockPricing={handleUnlockPricing}
            onOpenPhoto={openPurePhoto}
          />
          <ContactsSection lang={lang} />
        </main>

        <DuAssistant
          lang={lang}
          onJumpSection={handleJumpSection}
          onOpenPolas={() => navigate("polas")}
        />
      </div>

      <AboutMoreModal
        open={moreOpen}
        lang={lang}
        onClose={() => setMoreOpen(false)}
        onOpenPortfolio={() => setPortfolioOpen(true)}
        onOpenPhoto={openPurePhoto}
      />

      <PortfolioModal
        open={portfolioOpen}
        lang={lang}
        onClose={() => setPortfolioOpen(false)}
      />

      {/* Lightbox global de fotografía pura sin marco ni texto */}
      <PurePhotoLightbox
        src={purePhoto?.src ?? null}
        alt={purePhoto?.alt}
        onClose={() => setPurePhoto(null)}
      />
    </div>
  );
}
