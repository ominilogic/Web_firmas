"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, Sparkles, Check } from "lucide-react";
import { MaskReveal, Reveal } from "./reveal";
import { MagneticButton } from "./magnetic-button";

type Msg =
  | { from: "bot"; text: string; options?: string[] }
  | { from: "user"; text: string };

const PROFILES = [
  "Fundador / CEO",
  "Consultor / Advisor",
  "Inmobiliario premium",
  "Abogado / Notario",
  "Speaker / Conferencista",
  "Inversor / VC",
  "Otro",
];

const PROJECT_OPTIONS = [
  "Autoridad y prestigio",
  "Cercanía y conversión",
  "Innovación y diferenciación",
  "Discreción y exclusividad",
];

const STEPS = {
  greet: 0,
  askProfile: 1,
  askProject: 2,
  askName: 3,
  askWhatsapp: 4,
  done: 5,
} as const;

export function Concierge() {
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [step, setStep] = useState<number>(STEPS.greet);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [profile, setProfile] = useState("");
  const [project, setProject] = useState("");
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, step]);

  const start = () => {
    setError("");
    setStarted(true);
    setMessages([
      {
        from: "bot",
        text: "Soy el concierge de INSIGN. Voy a preparar tu primera insignia de prueba en menos de 90 segundos. Para empezar, ¿cuál de estos perfiles te describe mejor?",
        options: PROFILES,
      },
    ]);
    setStep(STEPS.askProfile);
  };

  const pushUser = (t: string) => setMessages((m) => [...m, { from: "user", text: t }]);

  const pushBot = (m: Omit<Extract<Msg, { from: "bot" }>, "from">) =>
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", ...m }]);
    }, 500);

  const chooseProfile = (p: string) => {
    setError("");
    setProfile(p);
    pushUser(p);
    pushBot({
      text: `Perfecto, ${p}. Ahora, ¿qué quieres proyectar cuando entregas tu insignia?`,
      options: PROJECT_OPTIONS,
    });
    setStep(STEPS.askProject);
  };

  const chooseProject = (p: string) => {
    setError("");
    setProject(p);
    pushUser(p);
    pushBot({
      text: "Excelente. Para que el estudio pueda armar tu insignia con calma, ¿cómo te llamas?",
    });
    setStep(STEPS.askName);
  };

  const submitName = () => {
    if (!text.trim()) {
      setError("Escribe tu nombre para que el estudio pueda personalizar el briefing.");
      return;
    }
    setError("");
    setName(text.trim());
    pushUser(text.trim());
    setText("");
    pushBot({
      text: `Un gusto, ${text.trim()}. Última pregunta: ¿a qué número de WhatsApp te enviamos tu enlace, tu QR y tus pases de Wallet cuando esté lista? (menos de 24 h)`,
    });
    setStep(STEPS.askWhatsapp);
  };

  const submitWhatsapp = () => {
    const normalized = text.trim();
    const digits = normalized.replace(/\D/g, "");
    if (digits.length < 8) {
      setError("Incluye un WhatsApp válido con código de país o lada.");
      return;
    }
    setError("");
    setWhatsapp(normalized);
    pushUser(normalized);
    setText("");
    pushBot({
      text: `Recibido. En menos de 24 horas un miembro del estudio te escribe por WhatsApp con tu insignia lista para activar. Mientras tanto, te dejo el enlace de acceso directo al dashboard de concierge.`,
    });
    setStep(STEPS.done);
  };

  const handleSend = () => {
    if (step === STEPS.askName) submitName();
    else if (step === STEPS.askWhatsapp) submitWhatsapp();
  };

  const inputId = "concierge-response";
  const helpId = "concierge-response-help";
  const errorId = "concierge-response-error";
  const isWhatsappStep = step === STEPS.askWhatsapp;

  return (
    <section
      id="concierge"
      className="relative py-28 lg:py-40 bg-graphite overflow-hidden cursor-aware noise-texture"
    >
      {/* Glow ambiental */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-copper/8 blur-[150px]" />
      </div>

      <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10">
        <div className="text-center max-w-[760px] mx-auto mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="mono-tag">09 · Concierge</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>
              Diseñamos tu primera <span className="text-copper-gradient">INSIGN</span>
            </MaskReveal>
            <MaskReveal delay={0.1}>en menos de 90 segundos.</MaskReveal>
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-platinum/65 leading-relaxed">
              Elige el tipo de perfil que tienes, cuéntanos qué quieres proyectar
              y preparamos tu insignia para que la puedas usar en tu próximo
              evento.
            </p>
          </Reveal>
        </div>

        {/* Chat card */}
        <Reveal delay={0.1}>
          <div className="glass-card rounded-3xl overflow-hidden max-w-[820px] mx-auto">
            {/* Header */}
            <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-copper/30 to-graphite border border-copper/40 grid place-items-center">
                    <Sparkles size={16} className="text-copper" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-copper border-2 border-graphite glow-copper" />
                </div>
                <div>
                  <div className="font-display text-sm font-medium text-platinum">
                    Concierge INSIGN
                  </div>
                  <div className="font-mono-lux text-[10px] uppercase tracking-wider text-copper/70 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-copper animate-pulse" />
                    En línea · Responde en &lt;90s
                  </div>
                </div>
              </div>
              <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                Sesión segura
              </span>
            </div>

            {/* Chat body */}
            <div
              ref={scrollRef}
              className="h-[420px] overflow-y-auto px-4 lg:px-6 py-6 space-y-4"
              style={{
                scrollbarWidth: "thin",
              }}
            >
              {!started && (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-copper/25 to-graphite border border-copper/40 grid place-items-center mb-6"
                  >
                    <MessageCircle size={26} className="text-copper" strokeWidth={1.5} />
                  </motion.div>
                  <h3 className="font-display text-2xl font-medium text-platinum mb-3">
                    Tu insignia, diseñada a mano.
                  </h3>
                  <p className="text-platinum/55 max-w-[460px] mb-8 leading-relaxed">
                    Inicia una conversación con el concierge. Te hará 4 preguntas
                    y en menos de 24 horas recibes tu enlace, tu QR y tus pases
                    de Wallet por WhatsApp.
                  </p>
                  <MagneticButton onClick={start} variant="primary">
                    Comenzar mandato
                  </MagneticButton>
                </div>
              )}

              <AnimatePresence initial={false}>
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={
                      m.from === "bot" ? "flex justify-start" : "flex justify-end"
                    }
                  >
                    <div
                      className={
                        m.from === "bot"
                          ? "max-w-[80%] rounded-2xl rounded-tl-sm bg-graphite-soft border border-white/[0.06] px-4 py-3"
                          : "max-w-[80%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-copper/25 to-copper/10 border border-copper/30 px-4 py-3"
                      }
                    >
                      <p
                        className={`text-sm leading-relaxed ${
                          m.from === "bot" ? "text-platinum/85" : "text-platinum"
                        }`}
                      >
                        {m.text}
                      </p>

                      {m.from === "bot" && m.options && i === messages.length - 1 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {m.options.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => {
                                if (step === STEPS.askProfile) chooseProfile(opt);
                                else if (step === STEPS.askProject) chooseProject(opt);
                              }}
                              className="px-3 py-2 rounded-lg text-xs border border-copper/30 bg-copper/5 text-platinum hover:bg-copper/15 hover:border-copper/50 transition-all duration-200 font-medium"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Pantalla de éxito */}
              {step === STEPS.done && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                  className="mt-6 p-6 rounded-2xl border border-copper/30 bg-copper/5"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-copper/20 border border-copper/40 grid place-items-center">
                      <Check size={18} className="text-copper" />
                    </div>
                    <div>
                      <div className="font-display text-lg font-medium text-platinum mb-1">
                        Briefing enviado al estudio
                      </div>
                      <div className="text-sm text-platinum/55 leading-relaxed">
                        Perfil: <span className="text-platinum">{profile}</span> · Proyección:{" "}
                        <span className="text-platinum">{project}</span> · Contacto:{" "}
                        <span className="text-platinum">{whatsapp}</span>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href="#top"
                          className="text-xs font-mono-lux uppercase tracking-wider text-copper hover:text-copper-bright transition-colors"
                        >
                          Volver arriba ↑
                        </a>
                        <span className="text-platinum/30 text-xs">|</span>
                        <a
                          href="#flujo"
                          className="text-xs font-mono-lux uppercase tracking-wider text-platinum/50 hover:text-platinum transition-colors"
                        >
                          Repasar el flujo
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            {started && step !== STEPS.done && (
              <div className="px-4 lg:px-6 py-4 border-t border-white/[0.06]">
                <label
                  htmlFor={inputId}
                  className="sr-only"
                >
                  {isWhatsappStep ? "Número de WhatsApp" : "Nombre para tu briefing INSIGN"}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id={inputId}
                    type={isWhatsappStep ? "tel" : "text"}
                    inputMode={isWhatsappStep ? "tel" : "text"}
                    autoComplete={isWhatsappStep ? "tel" : "name"}
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      if (error) setError("");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSend();
                    }}
                    placeholder={
                      step === STEPS.askName
                        ? "Tu nombre"
                        : isWhatsappStep
                          ? "+52 55 0000 0000"
                          : "Escribe tu respuesta…"
                    }
                    aria-describedby={`${helpId}${error ? ` ${errorId}` : ""}`}
                    aria-invalid={Boolean(error)}
                    className="flex-1 bg-graphite border border-white/[0.08] rounded-lg px-4 py-3 text-sm text-platinum placeholder:text-platinum/35 focus:outline-none focus:border-copper/50 focus:ring-2 focus:ring-copper/15 transition-all"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!text.trim()}
                    className="shrink-0 w-11 h-11 rounded-lg bg-gradient-to-br from-copper/30 to-graphite border border-copper/40 grid place-items-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-copper/20 transition-colors"
                    aria-label="Enviar respuesta al concierge"
                  >
                    <Send size={16} className="text-copper" />
                  </button>
                </div>
                <p id={helpId} className="mt-2 text-[11px] leading-relaxed text-platinum/40">
                  {isWhatsappStep
                    ? "Usaremos este número solo para enviarte el enlace, QR y pases Wallet de tu prueba."
                    : "Tu respuesta ayuda a personalizar la primera versión de tu insignia."}
                </p>
                {error && (
                  <p id={errorId} role="alert" className="mt-2 text-xs text-copper-bright">
                    {error}
                  </p>
                )}
              </div>
            )}

            {/* Footer microcopy */}
            <div className="px-6 py-3 border-t border-white/[0.04] bg-obsidian/40">
              <p className="text-[10px] font-mono-lux text-platinum/30 text-center uppercase tracking-widest">
                Sin tarjeta de crédito · 14 días de prueba · Datos usados solo para preparar tu insignia
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
