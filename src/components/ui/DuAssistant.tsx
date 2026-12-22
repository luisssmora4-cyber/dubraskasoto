import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import { CONTACT, type Lang } from "@/data/dubraska";

interface ChatMessage {
  id: number;
  from: "du" | "user";
  text: string;
  actionHref?: string;
  actionLabel?: string;
}

interface DuAssistantProps {
  lang: Lang;
  onJumpSection: (id: string) => void;
  onOpenPolas: () => void;
}

function replyFromDu(raw: string, lang: Lang): Omit<ChatMessage, "id" | "from"> {
  const q = raw.toLowerCase();

  if (q.match(/hola|buen|hey|hi|hello|saludo|quien eres|who are/)) {
    return {
      text:
        lang === "es"
          ? "¡Hola! Soy Du 🤍, tu asistente. Cuéntame, ¿qué necesitas hoy? Te puedo ayudar con campañas, medidas, polas, tarifas o cualquier duda."
          : "Hi! I'm Du 🤍, your assistant. Tell me—what do you need today? I can help with campaigns, stats, digitals, rates, or anything else.",
    };
  }

  if (q.match(/precio|tarifa|costo|cuanto|cotiz|codigo|código|rate|price|code/)) {
    return {
      text:
        lang === "es"
          ? "Por privacidad comercial las tarifas se desbloquean con un código de 4 dígitos en la sección «Mis Precios». Puedes pedirlo directo por WhatsApp al 0414-0178906 y te respondemos súper rápido 🤍."
          : "For commercial privacy, rates unlock with a 4-digit access code in the Rates section. Tap below to request it directly on WhatsApp 🤍.",
      actionHref: CONTACT.whatsappUrl(
        lang === "es"
          ? "Hola, vengo desde el Media Kit 2027 (chat con Du 🤍) para solicitar el código de acceso de 4 dígitos a las tarifas."
          : "Hi, reaching out from the 2027 Media Kit (Du 🤍 chat) to request the 4-digit rate card code.",
      ),
      actionLabel: lang === "es" ? "Pedir código por WhatsApp" : "Request code on WhatsApp",
    };
  }

  if (q.match(/medida|talla|altura|busto|cintura|cadera|jean|camisa|stat|height|size|measure/)) {
    return {
      text:
        lang === "es"
          ? "Claro 🤍 Las medidas oficiales son: Altura 1,70 m · Busto 84 · Cintura 60 · Cadera 90 · Camisa S · Jean talla 3. También puedes abrir la galería exclusiva de Polas."
          : "Of course 🤍 Official stats: Height 1.70 m · Bust 84 · Waist 60 · Hips 90 · Top S · Jeans size 3. You can also explore the exclusive Polas gallery.",
    };
  }

  if (q.match(/pola|polaroid|digital|casting/)) {
    return {
      text:
        lang === "es"
          ? "Tienes una galería dedicada solo con las 18 Polas naturales en estudio. Toca «Polas» aquí abajo o en la sección Mis Medidas 🤍."
          : "There is a dedicated gallery with all 18 pure natural-light studio Polas. Tap «Polas» right below or in the Stats section 🤍.",
    };
  }

  if (q.match(/marca|cliente|ocean|mulco|avanti|rctv|monastery|brand/)) {
    return {
      text:
        lang === "es"
          ? "En la esfera 3D de «Mis Marcas» puedes girar y tocar cualquiera de los logos oficiales (Avanti, Ocean Drive, Monastery, Mulco, Perfumes Factory, Honor, RCTV, Salomé y más) para ver el trabajo en foto grande 🤍."
          : "In the 3D «My Brands» sphere you can spin and tap any official brand logo (Avanti, Ocean Drive, Monastery, Mulco, Perfumes Factory, Honor, RCTV, Salomé & more) to view full campaign photography 🤍.",
    };
  }

  if (q.match(/contenido|servicio|ugc|reel|evento|actu|tv|content|service|duby/)) {
    return {
      text:
        lang === "es"
          ? "Se produce contenido UGC, Reels y videos comerciales integrales, actuación para comerciales, cobertura de eventos y alfombra roja, campañas de imagen de marca y cápsulas para TV o plataformas digitales."
          : "Services include UGC content, full-production commercial Reels, commercial acting, red-carpet & event coverage, brand ambassadorships, and TV/digital hosting.",
    };
  }

  if (q.match(/contact|what|corr|mail|insta|contrat|book|hire/)) {
    return {
      text:
        lang === "es"
          ? "Puedes escribir directo al WhatsApp +58 414 017 8906, al correo dubraskasoto30@gmail.com o por Instagram @dubraskaso."
          : "You can reach out directly via WhatsApp +58 414 017 8906, email dubraskasoto30@gmail.com, or Instagram @dubraskaso.",
      actionHref: CONTACT.whatsappUrl(
        lang === "es"
          ? "Hola, vengo desde el Media Kit interactivo (chat con Du 🤍) para conversar una propuesta."
          : "Hi, reaching out from the interactive Media Kit (Du 🤍 chat) to discuss a campaign.",
      ),
      actionLabel: lang === "es" ? "Escribir por WhatsApp" : "Message on WhatsApp",
    };
  }

  return {
    text:
      lang === "es"
        ? "Soy Du 🤍, tu asistente. Cuéntame qué necesitas saber — te ayudo con contenido, campañas, marcas, medidas, polas o el código de tarifas."
        : "I'm Du 🤍, your assistant. Tell me what you need—I can help with content, campaigns, brands, stats, polas, or the rate card code.",
  };
}

/**
 * Asistente de IA Du 🤍:
 * - Esfera 3D azul cielo con dos ojos en rayas verticales (`| |`) que siguen donde presionas.
 * - Nombre "Du 🤍" posicionado ARRIBA de la esfera (no a un lado).
 * - Saluda de forma cercana como "soy Du 🤍, tu asistente, cuéntame..." sin mencionar el nombre de ella.
 */
export function DuAssistant({ lang, onJumpSection, onOpenPolas }: DuAssistantProps) {
  const [open, setOpen] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 1,
      from: "du",
      text:
        lang === "es"
          ? "Hola, soy Du 🤍, tu asistente. Cuéntame, ¿en qué te puedo ayudar hoy?"
          : "Hi, I'm Du 🤍, your assistant. Tell me, how can I help you today?",
    },
  ]);

  const orbRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 1
        ? [
            {
              id: 1,
              from: "du",
              text:
                lang === "es"
                  ? "Hola, soy Du 🤍, tu asistente. Cuéntame, ¿en qué te puedo ayudar hoy?"
                  : "Hi, I'm Du 🤍, your assistant. Tell me, how can I help you today?",
            },
          ]
        : prev,
    );
  }, [lang]);

  // Seguimiento natural de los ojos hacia donde presionan / tocan / mueven en pantalla
  useEffect(() => {
    const track = (clientX: number, clientY: number) => {
      const el = orbRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 220);
      setEyeOffset({
        x: Math.cos(angle) * 5.2 * dist,
        y: Math.sin(angle) * 4.2 * dist,
      });
    };

    const onPointerDown = (e: PointerEvent) => track(e.clientX, e.clientY);
    const onPointerMove = (e: PointerEvent) => track(e.clientX, e.clientY);
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) track(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouchStart);
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 150);
    }, 3900);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendText = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: Date.now(), from: "user", text: trimmed };
    const duReply = replyFromDu(trimmed, lang);
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, from: "du", ...duReply }]);
    }, 240);
  };

  const quickChips =
    lang === "es"
      ? [
          { label: "Contenido", query: "¿Qué contenido se produce?" },
          { label: "Medidas", query: "¿Cuáles son las medidas?" },
          { label: "Código precios", query: "¿Cómo obtengo el código de precios?" },
          { label: "Polas", action: () => { setOpen(false); onOpenPolas(); } },
        ]
      : [
          { label: "Content", query: "What content is produced?" },
          { label: "Stats", query: "What are the measurements?" },
          { label: "Rate code", query: "How do I get the rate code?" },
          { label: "Polas", action: () => { setOpen(false); onOpenPolas(); } },
        ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] mx-auto flex w-full max-w-[460px] flex-col items-end px-3.5 pb-[max(env(safe-area-inset-bottom),18px)]">
      {/* Assistant Wall Transparente Azul Cielo (louisstudios/assistant-wall) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="pointer-events-auto mb-3 w-full max-w-[356px] overflow-hidden rounded-[28px] border border-white/75 bg-gradient-to-b from-[#E0F4FF]/82 via-[#BAE6FD]/68 to-[#E8F6FF]/84 shadow-[0_24px_60px_rgba(2,132,199,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.9)] backdrop-blur-2xl"
          >
            {/* Cabecera Du */}
            <div className="flex items-center justify-between border-b border-white/60 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div
                  className="grid size-9 place-items-center rounded-full shadow-[0_4px_14px_rgba(2,132,199,0.38),inset_0_2px_4px_rgba(255,255,255,0.85)]"
                  style={{
                    background:
                      "radial-gradient(circle at 32% 28%, #E0F7FF 0%, #60C5FF 42%, #0EA5E9 78%, #0369A1 100%)",
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="block h-2.5 w-[2.5px] rounded-full bg-white" />
                    <span className="block h-2.5 w-[2.5px] rounded-full bg-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[13.5px] font-bold text-[#0B1219]">
                    <span>Du 🤍</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/75 px-2 py-0.5 text-[9.5px] font-semibold text-[#0284C7]">
                      <span className="size-1.5 rounded-full bg-[#10B981]" />
                      {lang === "es" ? "En línea" : "Online"}
                    </span>
                  </div>
                  <p className="m-0 text-[10.5px] font-medium text-[#0B2239]/70">
                    {lang === "es" ? "Tu asistente personal" : "Your personal assistant"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Cerrar chat Du"
                onClick={() => setOpen(false)}
                className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/75 bg-white/55 text-[#0B2239] transition hover:bg-white"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Muro de tarjetas Assistant Wall deslizantes */}
            <div ref={listRef} className="du-scroll max-h-[250px] space-y-2.5 overflow-y-auto px-3.5 py-3.5">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-[20px] px-3.5 py-2.5 text-[12.5px] leading-[1.42] shadow-xs backdrop-blur-md ${
                      m.from === "user"
                        ? "rounded-br-md border border-white/50 bg-gradient-to-br from-[#38BDF8] to-[#0284C7] font-medium text-white"
                        : "rounded-bl-md border border-white/80 bg-white/72 text-[#0B1219]"
                    }`}
                  >
                    {m.text}
                    {m.actionHref && (
                      <a
                        href={m.actionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#0B1219] px-3 py-1 text-[11px] font-semibold text-white no-underline transition hover:bg-[#0284C7]"
                      >
                        <Sparkles className="size-3 text-[#7DD3FC]" />
                        <span>{m.actionLabel}</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sugerencias rápidas */}
            <div className="flex flex-wrap gap-1.5 border-t border-white/45 px-3.5 pt-2.5">
              {quickChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    if ("action" in chip && chip.action) chip.action();
                    else if ("query" in chip && chip.query) sendText(chip.query);
                  }}
                  className="cursor-pointer rounded-full border border-white/80 bg-white/55 px-2.5 py-1 text-[10.5px] font-semibold text-[#0369A1] transition hover:bg-white"
                >
                  {chip.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onJumpSection("mis-precios");
                }}
                className="cursor-pointer rounded-full border border-[#38BDF8]/45 bg-[#E0F2FE]/80 px-2.5 py-1 text-[10.5px] font-semibold text-[#0284C7] transition hover:bg-white"
              >
                {lang === "es" ? "Ir a Precios" : "Go to Rates"}
              </button>
            </div>

            {/* Caja de mensaje */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendText(input);
              }}
              className="flex items-center gap-2 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lang === "es" ? "Escríbele a Du..." : "Ask Du anything..."}
                className="h-9 flex-1 rounded-full border border-white/85 bg-white/75 px-3.5 text-[12.5px] text-[#0B1219] placeholder:text-[#0B2239]/45 focus:border-[#0EA5E9] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Enviar mensaje a Du"
                className="du-sky-orb grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-white transition active:scale-92"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascota 3D Esfera Azul Cielo "Du" con su nombre ARRIBA de la esfera */}
      <button
        ref={orbRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Cerrar asistente Du" : "Abrir chat con Du"}
        className="pointer-events-auto group relative flex cursor-pointer flex-col items-center gap-1.5 border-0 bg-transparent p-0 focus:outline-none"
      >
        {!open && (
          <span className="rounded-full border border-white/85 bg-white/88 px-2.5 py-0.5 text-[10.5px] font-bold text-[#0369A1] shadow-[0_6px_18px_rgba(14,165,233,0.22)] backdrop-blur-md">
            Du 🤍
          </span>
        )}
        <div
          className="animate-du-float relative grid size-14 place-items-center rounded-full border-2 border-white/90 transition-transform duration-200 group-hover:scale-108 group-active:scale-94"
          style={{
            background:
              "radial-gradient(circle at 30% 24%, #F0FAFF 0%, #93DBFF 28%, #38BDF8 62%, #0284C7 92%, #035388 100%)",
            boxShadow:
              "0 14px 30px rgba(2,132,199,0.44), 0 0 0 4px rgba(125,211,252,0.28), inset 0 4px 8px rgba(255,255,255,0.85), inset 0 -6px 12px rgba(3,83,136,0.4)",
          }}
        >
          {/* Reflejo especular 3D superior */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-2.5 top-1.5 h-3.5 w-6 -rotate-18 rounded-full bg-white/65 blur-[1.5px]"
          />

          {/* Dos ojos en forma de rayas verticales que siguen donde presionas */}
          <div
            className="relative z-10 flex items-center gap-2.5 transition-transform duration-150 ease-out"
            style={{
              transform: `translate3d(${eyeOffset.x.toFixed(1)}px, ${eyeOffset.y.toFixed(1)}px, 0)`,
            }}
          >
            <span
              className="block w-[3.4px] rounded-full bg-white shadow-[0_1px_4px_rgba(3,83,136,0.45)] transition-all duration-100"
              style={{ height: blink ? "2px" : "13px" }}
            />
            <span
              className="block w-[3.4px] rounded-full bg-white shadow-[0_1px_4px_rgba(3,83,136,0.45)] transition-all duration-100"
              style={{ height: blink ? "2px" : "13px" }}
            />
          </div>
        </div>
      </button>
    </div>
  );
}
