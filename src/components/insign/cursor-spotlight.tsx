"use client";

import { useEffect, useRef } from "react";

/**
 * Spotlight global que sigue el cursor.
 * Actualiza las variables CSS --cursor-x y --cursor-y en cualquier
 * sección con la clase .cursor-aware.
 *
 * Tendencia 2026/2027: el cursor se vuelve una fuente de luz.
 * Performance: usa requestAnimationFrame + throttling.
 */
export function CursorSpotlight() {
  const frame = useRef<number | null>(null);

  useEffect(() => {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const update = () => {
      // Actualiza variables en document root para que cualquier
      // .cursor-aware pueda usarlas
      document.documentElement.style.setProperty("--cursor-x", `${x}px`);
      document.documentElement.style.setProperty("--cursor-y", `${y}px`);
      frame.current = null;
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (frame.current === null) {
        frame.current = requestAnimationFrame(update);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  return null;
}
