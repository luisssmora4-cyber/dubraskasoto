import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BaseProps {
  children: ReactNode;
  variant?: "dark" | "sky";
  size?: "sm" | "md" | "lg";
  className?: string;
  wrapperClassName?: string;
}

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & {
    href: string;
  };

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-[12.5px]",
  md: "px-6 py-2.5 text-[13.5px]",
  lg: "px-7 py-3 text-[14.5px]",
} as const;

/**
 * Liquid Metal Button (inspirado en 21st.dev · johuniq/liquid-metal-button):
 * Aro metálico líquido cromado/azul cielo en movimiento continuo + destello fluido.
 * Estándar unificado para TODOS los botones interactivos del Media Kit.
 */
export function LiquidMetalButton(props: ButtonProps | AnchorProps) {
  const {
    children,
    variant = "dark",
    size = "md",
    className,
    wrapperClassName,
  } = props;

  const innerBase = variant === "sky" ? "du-liquid-metal-inner-light" : "du-liquid-metal-inner";
  const innerClass = cn(
    innerBase,
    "inline-flex w-full items-center justify-center gap-2 font-semibold tracking-[-0.01em]",
    SIZE_CLASSES[size],
    className,
  );

  if ("href" in props && props.href) {
    const { children: _c, variant: _v, size: _s, className: _cl, wrapperClassName: _w, href, ...rest } = props;
    return (
      <a
        href={href}
        className={cn("du-liquid-metal cursor-pointer no-underline", wrapperClassName)}
        {...rest}
      >
        <span className={innerClass}>{children}</span>
      </a>
    );
  }

  const { children: _c, variant: _v, size: _s, className: _cl, wrapperClassName: _w, type = "button", ...rest } =
    props as ButtonProps;

  return (
    <button
      type={type}
      className={cn("du-liquid-metal cursor-pointer border-0 bg-transparent focus:outline-none", wrapperClassName)}
      {...rest}
    >
      <span className={innerClass}>{children}</span>
    </button>
  );
}
