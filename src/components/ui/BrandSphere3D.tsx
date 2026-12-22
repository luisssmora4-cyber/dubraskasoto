import React, { useCallback, useEffect, useRef, useState } from "react";

export interface SphereBrandNode {
  id: string;
  src: string;
  alt: string;
  title: string;
}

export interface BrandSphere3DProps {
  items: SphereBrandNode[];
  containerSize?: number;
  sphereRadius?: number;
  dragSensitivity?: number;
  momentumDecay?: number;
  maxRotationSpeed?: number;
  baseLogoWidth?: number;
  perspective?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  className?: string;
  onSelect: (item: SphereBrandNode) => void;
}

interface SphericalPosition {
  theta: number;
  phi: number;
  radius: number;
}

interface WorldPosition {
  x: number;
  y: number;
  z: number;
  scale: number;
  zIndex: number;
  isVisible: boolean;
  fadeOpacity: number;
  originalIndex: number;
}

const SPHERE_MATH = {
  degreesToRadians: (deg: number) => deg * (Math.PI / 180),
  normalizeAngle: (angle: number) => {
    while (angle > 180) angle -= 360;
    while (angle < -180) angle += 360;
    return angle;
  },
};

/**
 * Esfera 3D interactiva de marcas (tonyzebastian/img-sphere adaptado a formato móvil):
 * - Logos reales flotando directamente en espacio 3D SIN círculo blanco ni caja de fondo.
 * - Arrastrable con dedo o mouse (con data-sphere-drag para no conflictuar con el simulador iPhone).
 * - Al presionar cualquier logo dispara `onSelect` para abrir directamente la fotografía grande.
 */
export const BrandSphere3D: React.FC<BrandSphere3DProps> = ({
  items,
  containerSize = 376,
  sphereRadius,
  dragSensitivity = 0.62,
  momentumDecay = 0.94,
  maxRotationSpeed = 4.6,
  baseLogoWidth = 86,
  perspective = 920,
  autoRotate = true,
  autoRotateSpeed = 0.28,
  className = "",
  onSelect,
}) => {
  const [rotation, setRotation] = useState({ x: 10, y: 16, z: 0 });
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [positions, setPositions] = useState<SphericalPosition[]>([]);
  const [inView, setInView] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const lastPointer = useRef({ x: 0, y: 0 });
  const dragMoved = useRef(0);
  const rafRef = useRef<number | null>(null);

  const actualRadius = sphereRadius ?? Math.round(containerSize * 0.425);

  // Distribución Fibonacci uniforme en 3D
  useEffect(() => {
    const count = items.length;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const angleIncrement = (2 * Math.PI) / goldenRatio;
    const out: SphericalPosition[] = [];

    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = angleIncrement * i;
      const phi = 14 + ((inclination * (180 / Math.PI)) / 180) * 152;
      const theta = (((azimuth * (180 / Math.PI)) % 360) + 360) % 360;
      out.push({ theta, phi, radius: actualRadius });
    }
    setPositions(out);
  }, [items.length, actualRadius]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.02,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const clampSpeed = useCallback(
    (speed: number) => Math.max(-maxRotationSpeed, Math.min(maxRotationSpeed, speed)),
    [maxRotationSpeed],
  );

  const updateMomentum = useCallback(() => {
    if (isDragging) return;

    setVelocity((prev) => {
      const next = { x: prev.x * momentumDecay, y: prev.y * momentumDecay };
      if (Math.abs(next.x) < 0.008 && Math.abs(next.y) < 0.008) return { x: 0, y: 0 };
      return next;
    });

    setRotation((prev) => {
      const speedFactor = hoveredIndex !== null ? 0.15 : 1;
      let nextY = prev.y + (autoRotate ? autoRotateSpeed * speedFactor : 0);
      nextY += clampSpeed(velocity.y);
      return {
        x: SPHERE_MATH.normalizeAngle(prev.x + clampSpeed(velocity.x)),
        y: SPHERE_MATH.normalizeAngle(nextY),
        z: prev.z,
      };
    });
  }, [isDragging, momentumDecay, velocity, clampSpeed, autoRotate, autoRotateSpeed, hoveredIndex]);

  useEffect(() => {
    if (!inView) return;
    const tick = () => {
      updateMomentum();
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [inView, updateMomentum]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragMoved.current = 0;
    setVelocity({ x: 0, y: 0 });
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    setIsDragging(true);
    dragMoved.current = 0;
    setVelocity({ x: 0, y: 0 });
    lastPointer.current = { x: touch.clientX, y: touch.clientY };
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPointer.current.x;
      const dy = e.clientY - lastPointer.current.y;
      dragMoved.current += Math.hypot(dx, dy);
      const rotDx = -dy * dragSensitivity;
      const rotDy = dx * dragSensitivity;
      setRotation((prev) => ({
        x: SPHERE_MATH.normalizeAngle(prev.x + clampSpeed(rotDx)),
        y: SPHERE_MATH.normalizeAngle(prev.y + clampSpeed(rotDy)),
        z: prev.z,
      }));
      setVelocity({ x: clampSpeed(rotDx), y: clampSpeed(rotDy) });
      lastPointer.current = { x: e.clientX, y: e.clientY };
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const dx = touch.clientX - lastPointer.current.x;
      const dy = touch.clientY - lastPointer.current.y;
      dragMoved.current += Math.hypot(dx, dy);
      if (dragMoved.current > 6) e.preventDefault();
      const rotDx = -dy * dragSensitivity;
      const rotDy = dx * dragSensitivity;
      setRotation((prev) => ({
        x: SPHERE_MATH.normalizeAngle(prev.x + clampSpeed(rotDx)),
        y: SPHERE_MATH.normalizeAngle(prev.y + clampSpeed(rotDy)),
        z: prev.z,
      }));
      setVelocity({ x: clampSpeed(rotDx), y: clampSpeed(rotDy) });
      lastPointer.current = { x: touch.clientX, y: touch.clientY };
    };

    const onUp = () => setIsDragging(false);

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("touchend", onUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onUp);
    };
  }, [isDragging, dragSensitivity, clampSpeed]);

  const worldPositions: WorldPosition[] = positions.map((pos, index) => {
    const thetaRad = SPHERE_MATH.degreesToRadians(pos.theta);
    const phiRad = SPHERE_MATH.degreesToRadians(pos.phi);
    const rotXRad = SPHERE_MATH.degreesToRadians(rotation.x);
    const rotYRad = SPHERE_MATH.degreesToRadians(rotation.y);

    let x = pos.radius * Math.sin(phiRad) * Math.cos(thetaRad);
    let y = pos.radius * Math.cos(phiRad);
    let z = pos.radius * Math.sin(phiRad) * Math.sin(thetaRad);

    const x1 = x * Math.cos(rotYRad) + z * Math.sin(rotYRad);
    const z1 = -x * Math.sin(rotYRad) + z * Math.cos(rotYRad);
    x = x1;
    z = z1;

    const y2 = y * Math.cos(rotXRad) - z * Math.sin(rotXRad);
    const z2 = y * Math.sin(rotXRad) + z * Math.cos(rotXRad);
    y = y2;
    z = z2;

    const fadeStart = -actualRadius * 0.08;
    const fadeEnd = -actualRadius * 0.58;
    const isVisible = z > fadeEnd;
    let fadeOpacity = 1;
    if (z <= fadeStart) {
      fadeOpacity = Math.max(0.14, (z - fadeEnd) / (fadeStart - fadeEnd));
    }

    const depthRatio = (z + actualRadius) / (2 * actualRadius);
    const scale = 0.62 + depthRatio * 0.58;

    return {
      x,
      y,
      z,
      scale,
      zIndex: Math.round(1000 + z),
      isVisible,
      fadeOpacity,
      originalIndex: index,
    };
  });

  const handleClickNode = (item: SphereBrandNode, e: React.MouseEvent) => {
    e.stopPropagation();
    if (dragMoved.current > 8) return;
    onSelect(item);
  };

  return (
    <div
      ref={containerRef}
      data-sphere-drag="true"
      className={`relative mx-auto select-none touch-none cursor-grab active:cursor-grabbing ${className}`}
      style={{
        width: containerSize,
        height: containerSize,
        perspective: `${perspective}px`,
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* Halo atmosférico azul hielo ultra sutil detrás de la esfera 3D */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[8%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(224,242,254,0.55) 0%, rgba(186,230,253,0.16) 46%, transparent 72%)",
        }}
      />

      <div className="relative h-full w-full" style={{ zIndex: 10 }}>
        {items.map((item, index) => {
          const pos = worldPositions[index];
          if (!pos || !pos.isVisible) return null;

          const isHovered = hoveredIndex === index;
          const logoW = baseLogoWidth * pos.scale;
          const logoH = Math.round(logoW * 0.66);
          const visualScale = isHovered ? 1.24 : 1;

          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.title}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={(e) => handleClickNode(item, e)}
              className="absolute flex cursor-pointer select-none items-center justify-center border-0 bg-transparent p-1 focus:outline-none"
              style={{
                width: `${logoW}px`,
                height: `${logoH}px`,
                left: `${containerSize / 2 + pos.x}px`,
                top: `${containerSize / 2 + pos.y}px`,
                opacity: isHovered ? 1 : pos.fadeOpacity,
                transform: `translate(-50%, -50%) scale(${visualScale})`,
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease",
                zIndex: isHovered ? 2400 : pos.zIndex,
              }}
            >
              {/* Logo real flotando limpio en 3D SIN círculo blanco */}
              <img
                src={item.src}
                alt={item.alt}
                draggable={false}
                loading={index < 10 ? "eager" : "lazy"}
                className="max-h-full max-w-full object-contain drop-shadow-[0_3px_10px_rgba(11,18,25,0.08)]"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
