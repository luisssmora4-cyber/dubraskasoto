import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { CONTACT, type Lang } from "@/data/dubraska";

interface SocialLinksProps {
  lang: Lang;
}

/**
 * Social Links (inspirado en 21st.dev · serafimcloud/social-links):
 * - Los 3 logos sociales reales (Instagram, WhatsApp, Correo) están siempre visibles con
 *   opacidad baja sutil.
 * - Al pasar el cursor, tocar o presionar cualquier opción, toma 100% opacidad y realiza
 *   el efecto flotante 3D característico; al presionar lleva directo a la red real.
 */
export function SocialLinks({ lang }: SocialLinksProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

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
    <div
      className="flex w-full items-end justify-center gap-5 pt-6 pb-3 sm:gap-7"
      onMouseLeave={() => setActiveId(null)}
    >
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
            onBlur={() => setActiveId(null)}
            onTouchStart={() => setActiveId(item.id)}
            onPointerDown={() => setActiveId(item.id)}
            className="group relative flex cursor-pointer flex-col items-center px-2 py-2 no-underline"
          >
            {/* Logo siempre visible en baja opacidad; al pasar dedo/cursor toma 100% opacidad + elevación 3D */}
            <motion.div
              animate={{
                opacity: isAct ? 1 : 0.28,
                y: isAct ? -12 : 0,
                scale: isAct ? 1.15 : 0.86,
                rotate: isAct ? -4 : 0,
              }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
              className={`mb-2.5 grid size-12 place-items-center rounded-[15px] bg-gradient-to-br ${item.gradient} ${
                isAct
                  ? "shadow-[0_14px_28px_rgba(11,18,25,0.24),inset_0_1.5px_2px_rgba(255,255,255,0.68)]"
                  : "shadow-[0_4px_12px_rgba(11,18,25,0.1)]"
              }`}
            >
              {item.icon}
            </motion.div>

            <span
              className={`text-[16.5px] font-semibold tracking-[-0.02em] transition-all duration-200 ${
                isAct ? "scale-105 text-[#0B1219] opacity-100" : "text-[#0B1219] opacity-42"
              }`}
            >
              {item.name}
            </span>
            <span
              className={`mt-0.5 max-w-[110px] truncate text-[10px] font-medium transition-all duration-200 ${
                isAct ? "text-[#0284C7] opacity-100" : "text-[#0B1219] opacity-38"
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
