"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Cuéntame cuántas cámaras quieres instalar, qué resolución o almacenamiento buscas (microSD, NVR, disco duro) y te ayudo a calcular cuánto graba y qué modelo te conviene.";

const INITIAL_SUGGESTIONS = [
  "¿Cuántos días graba una tarjeta microSD de 128 GB en 2K H.265?",
  "¿Qué disco duro conviene más para un NVR 24/7: WD Purple o Seagate SkyHawk?",
  "¿Qué cámara solar sin cuotas recomiendas para una fachada o finca?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("cg-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("cg_visitor_id");
      if (!vid) {
        vid = `cg-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("cg_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage restrictions
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options.slice(0, 3));
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude conectar con el asesor en este momento. Puedes calcular los días de grabación ahora mismo en nuestra Calculadora de CuantoGraba.com.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hubo un problema temporal de red. Intenta de nuevo o usa la Calculadora interactiva de almacenamiento en la parte superior.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div
          className="flex h-[510px] w-[min(92vw,375px)] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#07111d] text-white shadow-2xl"
          role="dialog"
          aria-label="Asesor de cámaras y almacenamiento CuantoGraba"
        >
          <div className="flex items-center justify-between border-b border-slate-800 bg-gradient-to-r from-[#0c1c31] to-[#112642] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="rec-dot" />
              <div>
                <p className="font-display text-sm font-extrabold text-white">
                  Asesor Técnico CuantoGraba
                </p>
                <p className="font-mono text-[10px] text-sky-300">
                  Cámaras, NVR, MicroSD y Cálculo 24/7
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div
            data-lenis-prevent=""
            className="flex-1 space-y-3 overflow-y-auto bg-[#0b1829] p-4 text-sm"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#0ea5e9] text-[#07111d] font-medium"
                      : "border border-slate-700/80 bg-[#122640] text-slate-100"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-[#122640] px-3.5 py-2 text-xs text-sky-300">
                Calculando recomendación técnica...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 3 && (
            <div className="flex flex-wrap gap-1.5 border-t border-slate-800 bg-[#07111d] px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-left text-[11px] text-sky-200 transition-colors hover:bg-sky-500/20"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-slate-800 bg-[#07111d] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: 4 cámaras 4K H.265 en 4 TB..."
              className="flex-1 rounded-xl border border-slate-700 bg-[#0f223a] px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0ea5e9] px-3.5 py-2 font-display text-xs font-extrabold text-[#07111d] transition-opacity disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          data-magnetic=""
          className="shine flex items-center gap-2.5 rounded-full border border-sky-400/40 bg-[#07111d] px-4 py-3 text-sm font-bold text-white shadow-2xl shadow-sky-950/60 transition-transform hover:scale-105"
        >
          <span className="rec-dot" />
          <span>Asesor de Grabación</span>
        </button>
      )}
    </div>
  );
}
