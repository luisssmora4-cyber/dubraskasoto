import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { CONTACT, type Lang } from "@/data/dubraska";

interface SocialLinksProps {
  lang: Lang;
}

/**
 * Social Links (inspirado en 21st.dev · serafimcloud/social-links):
 * Nombres limpios de las redes reales de Dubraska (Instagram, WhatsApp, Correo):
 * al tocar o pasar sobre un nombre, emerge suavemente el ícono 3D flotante con giro sutil
 * y al presionar lleva directo a la red real.
 */
export function SocialLinks({ lang }: SocialLinksProps) {
  const [activeId, setActiveId] = useState<string>("instagram");

  const socials = [
    {
      id: "instagram",
      name: "Instagram",
      sub: CONTACT.instagramHandle,
      href: CONTACT.instagramUrl,
      gradient: "from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
      icon: <Instagram className="size-6 text-white" strokeWidth={2} />,
      external: true,
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      sub: CONTACT.phoneDisplay,
      href: CONTACT.whatsappUrl(
        lang === "es"
          ? "Hola Dubraska, vi tu Media Kit 2027 y me gustaría conversar sobre una colaboración."
          : "Hi Dubraska, I saw your 2027 Media Kit and would love to discuss a collaboration.",
      ),
      gradient: "from-[#34D399] via-[#22C55E] to-[#15803D]",
      icon: <MessageCircle className="size-6 text-white" strokeWidth={2} />,
      external: true,
    },
    {
      id: "correo",
      name: lang === "es" ? "Correo" : "Email",
      sub: CONTACT.email,
      href: CONTACT.mailtoUrl(
        lang === "es" ? "Colaboración — Media Kit Dubraska Soto 2027" : "Booking — Dubraska Soto 2027 Media Kit",
        lang === "es"
          ? "Hola Dubraska,\n\nRevisamos tu Media Kit 2027 y nos gustaría conversar sobre una campaña contigo.\n"
          : "Hi Dubraska,\n\nWe reviewed your 2027 Media Kit and would love to discuss a campaign together.\n",
      ),
      gradient: "from-[#38BDF8] via-[#0EA5E9] to-[#0369A1]",
      icon: <Mail className="size-6 text-white" strokeWidth={2} />,
      external: false,
    },
  ];

  return (
    <div className="flex w-full items-end justify-center gap-6 pt-16 pb-3 sm:gap-8">
      {socials.map((item) => {
        const isAct = activeId === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            onMouseEnter={() => setActiveId(item.id)}
            onFocus={() => setActiveId(item.id)}
            onTouchStart={() => setActiveId(item.id)}
            className="group relative flex cursor-pointer flex-col items-center px-2 py-2 no-underline"
          >
            {/* Ícono 3D flotante estilo serafimcloud/social-links */}
            <AnimatePresence>
              {isAct && (
                <motion.div
                  key={`${item.id}-badge`}
                  initial={{ opacity: 0, y: 16, scale: 0.65, rotate: -10 }}
                  animate={{ opacity: 1, y: -56, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, y: 10, scale: 0.7, rotate: 8 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className={`pointer-events-none absolute top-0 grid size-13 place-items-center rounded-[16px] bg-gradient-to-br ${item.gradient} shadow-[0_14px_28px_rgba(11,18,25,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.65)]`}
                >
                  {item.icon}
                </motion.div>
              )}
            </AnimatePresence>

            <span
              className={`text-[17px] font-semibold tracking-[-0.02em] transition-all duration-200 ${
                isAct ? "scale-105 text-[#0B1219]" : "text-[#0B1219]/42 hover:text-[#0B1219]/75"
              }`}
            >
              {item.name}
            </span>
            <span
              className={`mt-0.5 max-w-[110px] truncate text-[10px] font-medium transition-opacity duration-200 ${
                isAct ? "text-[#0284C7] opacity-100" : "text-[#0B1219]/45 opacity-70"
              }`}
            >
              {item.sub}
            </span>
          </a>
        );
      })}
    </div>
  );
}
