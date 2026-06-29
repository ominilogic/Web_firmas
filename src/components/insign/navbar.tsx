"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Mercado", href: "#paradoja" },
  { label: "La insignia", href: "#insign" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Machotes", href: "#machotes" },
  { label: "Showcase", href: "#showcase" },
  { label: "Consola PRO", href: "#reverse-trial" },
  { label: "Inversión", href: "#inversion" },
  { label: "Dudas", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-obsidian/70 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav className="max-w-[1400px] mx-auto px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 rounded-md border border-copper/40 grid place-items-center overflow-hidden">
            <span className="font-display font-semibold text-copper text-lg leading-none">I</span>
            <div className="absolute inset-0 bg-copper/10 group-hover:bg-copper/20 transition-colors" />
          </div>
          <span className="font-display font-semibold tracking-tight text-platinum">
            INSIGN
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-platinum/65 hover:text-platinum transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle />
          <a
            href="#concierge"
            className="text-sm font-mono-lux uppercase tracking-wider text-copper hover:text-copper-bright transition-colors"
          >
            Solicitar Audiencia
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className="p-2 -mr-2 text-platinum"
            aria-label="Abrir menú"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-obsidian/95 backdrop-blur-xl border-t border-white/[0.06] overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-platinum/80 hover:text-platinum transition-colors py-1"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#concierge"
                onClick={() => setOpen(false)}
                className="mt-2 btn-primary-lux w-full"
              >
                Solicitar Audiencia
              </a>
              <div className="mt-3 flex items-center justify-center gap-2 pt-3 border-t border-white/[0.06]">
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                  Tema:
                </span>
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
