"use client";

import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

/**
 * Toggle de tema premium con estética INSIGN.
 * - Default: Light (marfil cálido)
 * - Alternativa: Dark (obsidian)
 * - Animación suave con AnimatePresence
 * - Sin flash de tema incorrecto (script anti-flash en layout.tsx)
 *
 * Patrón: renderiza placeholder estático en SSR, animación real en cliente
 * mediante suppressHydrationWarning en el botón.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  // resolvedTheme es undefined en SSR, string en cliente
  // suppressHydrationWarning en el botón maneja el mismatch
  const isDark = resolvedTheme === "dark";

  const handleToggle = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(10);
    }
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      onClick={handleToggle}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={isDark ? "Modo claro" : "Modo oscuro"}
      suppressHydrationWarning
      className={`relative w-9 h-9 rounded-lg border border-white/[0.08] bg-graphite hover:border-copper/40 transition-colors grid place-items-center group overflow-hidden ${className}`}
    >
      {/* En SSR se renderiza un placeholder neutro; en cliente, el icono correcto */}
      {resolvedTheme ? (
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Sun
                size={16}
                className="text-copper group-hover:text-copper-bright transition-colors"
                strokeWidth={1.5}
              />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Moon
                size={16}
                className="text-copper group-hover:text-copper-bright transition-colors"
                strokeWidth={1.5}
              />
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        // Placeholder SSR del mismo tamaño para evitar layout shift
        <div className="w-4 h-4" aria-hidden="true" />
      )}

      {/* Halo cobre en hover */}
      <div className="absolute inset-0 rounded-lg bg-copper/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </button>
  );
}
