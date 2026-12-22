import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/hooks/useInView";

interface CountUpNumberProps {
  target: number;
  decimals?: number;
  useComma?: boolean;
  prefix?: string;
  suffix?: string;
  start: boolean;
  durationMs?: number;
  className?: string;
}

/** Anima cualquier número del sitio de 0 al número final con tabular-nums. */
export function CountUpNumber({
  target,
  decimals = 0,
  useComma = false,
  prefix = "",
  suffix = "",
  start,
  durationMs = 1050,
  className = "",
}: CountUpNumberProps) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start) {
      setVal(0);
      return;
    }
    if (prefersReducedMotion()) {
      setVal(target);
      return;
    }

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, durationMs]);

  const raw = val.toFixed(decimals);
  const formatted = useComma ? raw.replace(".", ",") : raw;

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
