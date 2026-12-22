import { MessageCircle } from "lucide-react";
import { CONTACT, COPY, type Lang } from "@/data/dubraska";
import { TitleTypeReveal, TypewriterText } from "@/components/ui/TypewriterText";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { LiquidMetalButton } from "@/components/ui/LiquidMetalButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface ContactsSectionProps {
  lang: Lang;
}

/**
 * 6 · Mis contactos (`#mis-contactos`):
 * - Título escrito estilo PC + serafimcloud/social-links con canales reales de Dubraska.
 * - Mensaje de "Contrátame" con TypewriterText + botón Liquid Metal directo a WhatsApp.
 * - Sello discreto de COEV Design al cierre.
 */
export function ContactsSection({ lang }: ContactsSectionProps) {
  const [ref, seen] = useInView<HTMLElement>(0.18);
  const t = COPY[lang];

  return (
    <section
      ref={ref}
      id="mis-contactos"
      aria-label={lang === "es" ? "Mis contactos" : "My contacts"}
      className="relative z-10 w-full overflow-hidden bg-gradient-to-b from-white via-[#F5FAFF] to-[#E6F4FF] px-5 pb-24 pt-10 text-center"
    >
      <TitleTypeReveal
        lightText={t.contactsTitleLight}
        boldText={t.contactsTitleBold}
        start={seen}
        className="text-[35px] leading-none"
      />

      {/* Social Links (serafimcloud/social-links) con enlaces directos reales */}
      <div className="mt-2">
        <SocialLinks lang={lang} />
      </div>

      {/* Tarjeta editorial de "Contrátame" + botón directo a WhatsApp */}
      <div className="mx-auto mt-6 max-w-[366px] rounded-[26px] border border-white/90 bg-white/75 px-5 py-6 shadow-[0_14px_38px_rgba(14,165,233,0.12)] backdrop-blur-md">
        <h3 className="m-0 text-[18px] font-bold tracking-[-0.02em] text-[#0B1219]">
          {t.contactsInviteTitle}
        </h3>

        <div className="mt-2">
          <TypewriterText
            key={`contact-msg-${lang}`}
            start={seen}
            speed={12}
            delayMs={200}
            segments={[{ text: t.contactsInviteDesc }]}
            className="text-[12.5px] leading-[1.46] text-[#0B1219]/72"
          />
        </div>

        <div className="mt-5 flex justify-center">
          <LiquidMetalButton
            variant="dark"
            size="lg"
            href={CONTACT.whatsappUrl(
              lang === "es"
                ? "Hola Dubraska, vi tu Media Kit 2027 y me gustaría contratarte para nuestra próxima campaña."
                : "Hi Dubraska, I reviewed your 2027 Media Kit and would love to book you for our next campaign.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="size-4 text-[#7DD3FC]" />
            <span>{t.contactsHireBtn}</span>
          </LiquidMetalButton>
        </div>
      </div>

      {/* Firma discreta COEV Design */}
      <footer className="mt-10 flex flex-col items-center gap-2 text-[10.5px] text-[#0B2239]/60">
        <span>© 2027 Dubraska Soto · Media Kit Oficial</span>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1219]/8 bg-white/70 px-3 py-1 backdrop-blur-sm">
          <span className="uppercase tracking-[0.14em]">{t.madeBy}</span>
          <img src={asset("assets/coev_dark.png")} alt="COEV Design" className="h-3.5 w-auto object-contain" />
          <strong className="font-bold uppercase tracking-[0.12em] text-[#0B1219]">COEV Design</strong>
        </div>
      </footer>
    </section>
  );
}
