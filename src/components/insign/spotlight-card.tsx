"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

/**
 * Card Bento con efecto spotlight que sigue el cursor.
 * Variables CSS --mouse-x y --mouse-y actualizadas en onMouseMove.
 * Reveal animado al entrar en viewport (mask reveal desde abajo).
 */
export function SpotlightCard({
  children,
  className,
  index = 0,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty("--mouse-x", `${x}px`);
    ref.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.1,
      }}
      className={cn(
        "card-graphite bento-spotlight spatial-card p-8 group transition-colors duration-300",
        "hover:border-copper/30",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
