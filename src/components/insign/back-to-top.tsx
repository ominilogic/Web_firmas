"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * Botón "volver arriba" que aparece tras hacer scroll > 800px.
 * Estética INSIGN: glassmorphism + cobre + animación magnética sutil.
 * Posición: bottom-right, fixed, respeta safe areas móviles.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > 800);
  });

  const handleClick = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(10);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleClick}
          aria-label="Volver arriba"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full glass-card grid place-items-center hover:border-copper/50 transition-colors group"
          style={{
            bottom: "calc(env(safe-area-inset-bottom, 0px) + 1.5rem)",
          }}
        >
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArrowUp
              size={18}
              className="text-copper group-hover:text-copper-bright transition-colors"
              strokeWidth={2}
            />
          </motion.div>
          {/* Halo cobre */}
          <div className="absolute inset-0 rounded-full bg-copper/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
