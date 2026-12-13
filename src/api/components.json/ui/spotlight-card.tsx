import { useEffect, type CSSProperties, type ReactNode } from "react";
import "./spotlight-card.css";

type GlowColor = "blue" | "purple" | "green" | "red" | "orange";
type GlowSize = "sm" | "md" | "lg";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: GlowColor;
  size?: GlowSize;
  width?: string | number;
  height?: string | number;
  customSize?: boolean;
}

const glowHue: Record<GlowColor, number> = {
  blue: 220,
  purple: 280,
  green: 112,
  red: 4,
  orange: 28,
};

const sizeClasses: Record<GlowSize, string> = {
  sm: "h-64 w-48",
  md: "h-80 w-64",
  lg: "h-96 w-80",
};

type GlowCardStyle = CSSProperties & {
  "--gn-glow-base": number;
};

export function GlowCard({
  children,
  className = "",
  glowColor = "green",
  size = "md",
  width,
  height,
  customSize = false,
}: GlowCardProps) {
  const style: GlowCardStyle = {
    "--gn-glow-base": glowHue[glowColor],
    ...(width === undefined ? {} : { width }),
    ...(height === undefined ? {} : { height }),
  };
  const sizing = customSize ? "" : `${sizeClasses[size]} aspect-[3/4]`;

  return (
    <div
      data-glow-card
      className={`gn-glow-frame ${sizing} relative grid grid-rows-[1fr_auto] gap-4 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-[0_1rem_2rem_-1rem_black] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export function GlowPointer() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        root.style.setProperty("--gn-glow-x", `${x}px`);
        root.style.setProperty("--gn-glow-y", `${y}px`);
        root.style.setProperty("--gn-glow-active", "1");
      });
    };

    const reset = () => root.style.setProperty("--gn-glow-active", "0");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    root.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      root.removeEventListener("pointerleave", reset);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
