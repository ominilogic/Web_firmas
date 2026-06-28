"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  /** Fuerza de atracción del cursor. 0.15 = 15% por defecto. */
  strength?: number;
  href?: string;
  ariaLabel?: string;
}

/**
 * Botón magnético de lujo.
 * Calcula la distancia del cursor y se mueve hacia él (15% por defecto).
 * En móvil vibra con navigator.vibrate.
 */
export function MagneticButton({
  children,
  onClick,
  variant = "primary",
  className,
  strength = 0.15,
  href,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 15, mass: 0.3 });
  const sy = useSpring(my, { stiffness: 200, damping: 15, mass: 0.3 });

  // Para mover el contenido interno en oposición sutil
  const innerX = useTransform(sx, (v) => v * -0.25);
  const innerY = useTransform(sy, (v) => v * -0.25);

  const handleMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    mx.set(x * strength);
    my.set(y * strength);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  const handleClick = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(15);
    }
    onClick?.();
  };

  const baseClass =
    variant === "primary" ? "btn-primary-lux" : "btn-secondary-lux";

  const content = (
    <motion.span
      style={{ x: innerX, y: innerY }}
      className="relative z-10 inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  const motionProps = {
    ref: ref as never,
    style: { x: sx, y: sy },
    onMouseMove: handleMove,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: handleLeave,
    onClick: handleClick,
    "aria-label": ariaLabel,
    className: cn(baseClass, className),
    "data-hovered": hovered,
  };

  if (href) {
    return (
      <motion.a href={href} {...motionProps}>
        {content}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" {...motionProps}>
      {content}
    </motion.button>
  );
}
