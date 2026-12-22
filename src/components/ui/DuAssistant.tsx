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
          ? "¡Hola! Soy Du 🤍, el asistente de Dubraska Soto. Cuéntame, ¿estás buscando reservar una campaña, conocer sus medidas, ver sus polas o solicitar su código de tarifas?"
          : "Hi! I'm Du 🤍, Dubraska Soto's assistant. Tell me—are you looking to book a campaign, check her measurements, view her digitals, or request her private rate code?",
    };
  }

  if (q.match(/precio|tarifa|costo|cuanto|cotiz|codigo|código|rate|price|code/)) {
    return {
      text:
        lang === "es"
          ? "Por privacidad comercial, las tarifas de Dubraska se desbloquean con un código de 4 dígitos en la sección «Mis Precios». Puedes pedírselo directo por WhatsApp al 0414-0178906 y te atiende súper rápido 🤍."
          : "For commercial privacy, Dubraska's rates unlock with a 4-digit access code in the Rates section. Tap below to request it directly on WhatsApp 🤍.",
      actionHref: CONTACT.whatsappUrl(
        lang === "es"
          ? "Hola Dubraska, Du 🤍 me dio tu contacto para solicitar el código de acceso a tus tarifas 2027."
          : "Hi Dubraska, Du 🤍 shared your contact so I can request the access code for your 2027 rates.",
      ),
      actionLabel: lang === "es" ? "Pedir código por WhatsApp" : "Request code on WhatsApp",
    };
  }

  if (q.match(/medida|talla|altura|busto|cintura|cadera|jean|camisa|stat|height|size|measure/)) {
    return {
      text:
        lang === "es"
          ? "Claro que sí 🤍 Sus medidas oficiales son: Altura 1,70 m · Busto 84 · Cintura 60 · Cadera 90 · Camisa S · Jean talla 3. También puedes ver sus Polas naturales en estudio."
          : "Of course 🤍 Her official stats are: Height 1.70 m · Bust 84 · Waist 60 · Hips 90 · Top S · Jeans size 3. You can also view her natural studio Polas.",
    };
  }

  if (q.match(/pola|polaroid|digital|casting/)) {
    return {
      text:
        lang === "es"
          ? "Tenemos una galería exclusiva solo con sus 18 Polas oficiales en luz natural de estudio. Toca el botón «Polas» en Mis Medidas o en el menú superior 🤍."
          : "We have a dedicated gallery featuring her 18 pure natural-light studio Polas. Tap the «Digitals / Polas» button in Stats or the menu 🤍.",
    };
  }

  if (q.match(/marca|cliente|ocean|mulco|avanti|rctv|monastery|brand/)) {
    return {
      text:
        lang === "es"
          ? "Dubraska ha trabajado con más de 50 marcas de moda, belleza, relojería y TV como Ocean Drive, Avanti, Monastery, Mulco Vzla, Perfumes Factory, Honor, RCTV, Tolón, Salomé y Óptica Caroní. ¡Si tocas cualquier logo en «Mis Marcas» verás su trabajo!"
          : "Dubraska has collaborated with 50+ fashion, beauty, watch, and TV brands including Ocean Drive, Avanti, Monastery, Mulco Vzla, Perfumes Factory, Honor, RCTV, and Tolón. Tap any logo in My Brands to view her editorial work!",
    };
  }

  if (q.match(/contenido|servicio|ugc|reel|evento|actu|tv|content|service|duby/)) {
    return {
      text:
        lang === "es"
          ? "Dubraska es diseñadora de moda (creadora de Duby), modelo, actriz y creadora de contenido: produce UGC, Reels integrales, actuación para comerciales, cobertura de eventos/alfombra roja, campañas de imagen y cápsulas para TV."
          : "Dubraska is a fashion designer (founder of Duby), model, actress, and creator: she delivers UGC, full-production Reels, commercial acting, red-carpet/event coverage, brand ambassadorships, and TV hosting.",
    };
  }

  if (q.match(/contact|what|corr|mail|insta|contrat|book|hire/)) {
    return {
      text:
        lang === "es"
          ? "Puedes escribirle directo al WhatsApp +58 414 017 8906, al correo dubraskasoto30@gmail.com o por Instagram @dubraskaso. ¡Le encantará conocer tu proyecto!"
          : "You can reach her directly on WhatsApp +58 414 017 8906, email dubraskasoto30@gmail.com, or Instagram @dubraskaso. She'd love to hear about your project!",
      actionHref: CONTACT.whatsappUrl(
        lang === "es"
          ? "Hola Dubraska, vengo desde tu Media Kit interactivo (chat con Du 🤍) para conversar una propuesta."
          : "Hi Dubraska, reaching out from your interactive Media Kit (Du 🤍 chat) to discuss a campaign.",
      ),
      actionLabel: lang === "es" ? "Escribir por WhatsApp" : "Message on WhatsApp",
    };
  }

  return {
    text:
      lang === "es"
        ? "Hola, soy Du 🤍, el asistente de Dubraska Soto. Cuéntame qué necesitas saber sobre su trabajo (contenido UGC, campañas, marcas, medidas, polas o cómo pedir el código de tarifas) y te ayudo al instante."
        : "Hi, I'm Du 🤍, Dubraska Soto's assistant. Tell me what you'd like to know about her work (UGC, campaigns, brands, measurements, polas, or how to request her rate code) and I'll help right away.",
  };
}

/**
 * Asistente de IA Du 🤍:
 * - Mascota flotante inspirada en 21st.dev · carolinaraulino/ai-agent-mascot:
 *   Esfera 3D azul cielo (en vez de rana) con dos ojitos en rayas verticales (`| |`)
 *   que parpadean y siguen suavemente el punto donde el usuario toca o mueve en el teléfono.
 * - Chat inspirado en 21st.dev · louisstudios/assistant-wall:
 *   Muro de tarjetas translúcidas azul cielo transparente que se deslizan suavemente hacia arriba.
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
          ? "Hola, soy Du 🤍, el asistente de Dubraska Soto. Cuéntame, ¿en qué puedo ayudarte hoy?"
          : "Hi, I'm Du 🤍, Dubraska Soto's assistant. Tell me, how can I help you today?",
    },
  ]);

  const orbRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Actualizar saludo inicial si cambia idioma y aún no han chateado
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 1
        ? [
            {
              id: 1,
              from: "du",
              text:
                lang === "es"
                  ? "Hola, soy Du 🤍, el asistente de Dubraska Soto. Cuéntame, ¿en qué puedo ayudarte hoy?"
                  : "Hi, I'm Du 🤍, Dubraska Soto's assistant. Tell me, how can I help you today?",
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

  // Parpadeo orgánico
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
    }, 280);
  };

  const quickChips =
    lang === "es"
      ? [
          { label: "Contenido", query: "¿Qué contenido hace Dubraska?" },
          { label: "Medidas", query: "¿Cuáles son sus medidas?" },
          { label: "Código precios", query: "¿Cómo obtengo el código de precios?" },
          { label: "Polas", action: () => { setOpen(false); onOpenPolas(); } },
        ]
      : [
          { label: "Content", query: "What content does Dubraska create?" },
          { label: "Stats", query: "What are her measurements?" },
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
                    {lang === "es" ? "Asistente de Dubraska Soto" : "Dubraska Soto's Assistant"}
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

      {/* Mascota 3D Esfera Azul Cielo "Du" con ojos en dos rayas que siguen el toque */}
      <button
        ref={orbRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Cerrar asistente Du" : "Abrir chat con Du, asistente de Dubraska"}
        className="pointer-events-auto group relative flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 focus:outline-none"
      >
        {!open && (
          <span className="rounded-full border border-white/85 bg-white/86 px-2.5 py-1 text-[11px] font-bold text-[#0369A1] shadow-[0_6px_18px_rgba(14,165,233,0.22)] backdrop-blur-md">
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
