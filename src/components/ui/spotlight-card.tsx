import React, { useEffect, useRef, type ReactNode } from "react";

export interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "green" | "red" | "orange";
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  customSize?: boolean;
}

const glowColorMap = {
  blue: { base: 220, spread: 80 },
  purple: { base: 280, spread: 120 },
  green: { base: 120, spread: 90 },
  red: { base: 0, spread: 90 },
  orange: { base: 30, spread: 90 },
};

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
};

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "blue",
  size = "md",
  width,
  height,
  customSize = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncPointer = (e: PointerEvent) => {
      if (!cardRef.current) return;
      cardRef.current.style.setProperty("--x", e.clientX.toFixed(2));
      cardRef.current.style.setProperty("--xp", (e.clientX / window.innerWidth).toFixed(2));
      cardRef.current.style.setProperty("--y", e.clientY.toFixed(2));
      cardRef.current.style.setProperty("--yp", (e.clientY / window.innerHeight).toFixed(2));
    };
    document.addEventListener("pointermove", syncPointer);
    return () => document.removeEventListener("pointermove", syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor];
  const inlineStyles: React.CSSProperties & Record<`--${string}`, string | number> = {
    "--base": base,
    "--spread": spread,
    "--radius": 22,
    "--border-size": "2px",
    "--spotlight-size": "220px",
    "--hue": `calc(${base} + (var(--xp, 0) * ${spread}))`,
    ...(width !== undefined ? { width: typeof width === "number" ? `${width}px` : width } : {}),
    ...(height !== undefined ? { height: typeof height === "number" ? `${height}px` : height } : {}),
  };

  return (
    <div
      ref={cardRef}
      data-glow
      style={inlineStyles}
      className={`relative rounded-[22px] border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-white/[0.04] backdrop-blur-md p-6 ${
        customSize ? "" : sizeMap[size]
      } ${className}`}
    >
      {children}
    </div>
  );
};
