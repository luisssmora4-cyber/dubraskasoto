import { useEffect, useMemo, useRef, useState } from "react";
import { prefersReducedMotion } from "@/hooks/useInView";

export interface TextSeg {
  text: string;
  bold?: boolean;
  className?: string;
}

interface TypewriterTextProps {
  segments: readonly TextSeg[];
  start?: boolean;
  /** Milisegundos base por letra (calibrado ágil para lectura fluida móvil, no lento) */
  speed?: number;
  delayMs?: number;
  className?: string;
  boldClass?: string;
  lightClass?: string;
  keepCaret?: boolean;
  as?: "p" | "div" | "span" | "h1" | "h2" | "h3";
  onDone?: () => void;
}

/**
 * TypewriterText (inspirado en 21st.dev · preetsuthar17/typewriter-text):
 * Escritura ágil letra por letra con cursor parpadeante y reserva exacta de espacio
 * (evita saltos de altura al escribirse en pantallas de teléfono).
 */
export function TypewriterText({
  segments,
  start = true,
  speed = 14,
  delayMs = 80,
  className = "",
  boldClass = "font-bold",
  lightClass = "font-normal",
  keepCaret = false,
  as: Tag = "p",
  onDone,
}: TypewriterTextProps) {
  const full = useMemo(() => segments.map((s) => s.text).join(""), [segments]);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    setN(0);
    setDone(false);
  }, [full]);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setN(full.length);
      setDone(true);
      doneRef.current?.();
      return;
    }

    const times: number[] = [];
    let acc = delayMs;
    const isFast = speed <= 6;
    for (let k = 0; k < full.length; k++) {
      times.push(acc);
      const ch = full[k];
      let d = speed * (0.7 + Math.random() * 0.55);
      if (",;:".includes(ch)) d += isFast ? 14 : 42;
      else if (".!?".includes(ch)) d += isFast ? 24 : 72;
      acc += d;
    }

    const t0 = performance.now();
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const elapsed = performance.now() - t0;
      while (i < full.length && times[i] <= elapsed) i += 1;
      setN(i);
      if (i >= full.length) {
        setDone(true);
        doneRef.current?.();
        return;
      }
      timer = setTimeout(tick, Math.max(8, times[i] - elapsed));
    };
    timer = setTimeout(tick, delayMs);
    return () => clearTimeout(timer);
  }, [start, full, speed, delayMs]);

  const renderUpTo = (limit: number) => {
    let used = 0;
    return segments.map((s, idx) => {
      const take = Math.max(0, Math.min(s.text.length, limit - used));
      used += s.text.length;
      if (take === 0) return null;
      const w = s.bold === undefined ? "" : s.bold ? boldClass : lightClass;
      return (
        <span key={idx} className={`${w} ${s.className ?? ""}`}>
          {s.text.slice(0, take)}
        </span>
      );
    });
  };

  const showCaret = start && (!done || keepCaret);

  return (
    <Tag className={`relative ${className}`} aria-label={full}>
      <span aria-hidden className="invisible block select-none whitespace-pre-line">
        {segments.map((s, idx) => (
          <span key={idx} className={s.bold === undefined ? "" : s.bold ? boldClass : lightClass}>
            {s.text}
          </span>
        ))}
      </span>
      <span aria-hidden className="absolute inset-0 block whitespace-pre-line">
        {renderUpTo(n)}
        {showCaret && <span className="caret" />}
      </span>
    </Tag>
  );
}

interface TitleTypeRevealProps {
  lightText: string;
  boldText: string;
  start: boolean;
  className?: string;
}

/**
 * Título principal editorial (estilo logo-cloud-15 + escritura tipo PC letra por letra):
 * Negro puro editorial (#0B1219) fiel al PDF (sin destello azul), peso ligero + peso black.
 */
export function TitleTypeReveal({ lightText, boldText, start, className = "" }: TitleTypeRevealProps) {
  const full = `${lightText}${boldText}`;
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setN(0);
    setDone(false);
  }, [full]);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setN(full.length);
      setDone(true);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= full.length) {
        setDone(true);
        window.clearInterval(id);
      }
    }, 34);
    return () => window.clearInterval(id);
  }, [start, full]);

  const lightTake = Math.min(lightText.length, n);
  const boldTake = Math.max(0, n - lightText.length);

  return (
    <h2
      aria-label={full}
      className={`relative m-0 text-center tracking-[-0.035em] text-[#0B1219] ${className}`}
    >
      <span aria-hidden className="invisible select-none">
        <span className="font-extralight">{lightText}</span>
        <span className="font-black">{boldText}</span>
      </span>
      <span aria-hidden className="absolute inset-0 flex items-center justify-center whitespace-pre">
        <span className="font-extralight text-[#0B1219]">{lightText.slice(0, lightTake)}</span>
        <span className="font-black text-[#0B1219]">{boldText.slice(0, boldTake)}</span>
        {start && !done && <span className="caret text-[#0B1219]" />}
      </span>
    </h2>
  );
}
