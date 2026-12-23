"use client";

import { useState } from "react";
import Link from "next/link";
import { CLUSTERS, SITE_NAME } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#07111d]/94 text-white backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0ea5e9] to-[#10b981] font-mono text-xs font-extrabold text-[#07111d] shadow-lg shadow-sky-500/20">
            REC
          </span>
          <div className="leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              {SITE_NAME}
              <span className="text-[#38bdf8]">.com</span>
            </span>
            <span className="mt-0.5 block font-mono text-[10px] text-emerald-300/90">
              VIDEOVIGILANCIA & ALMACENAMIENTO
            </span>
          </div>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/calculadora/"
            className="rounded-lg bg-sky-500/15 border border-sky-400/30 px-3 py-1.5 text-sm font-bold text-sky-300 transition-colors hover:bg-sky-500/25 hover:text-white"
          >
            Calculadora de Grabación
          </Link>
          <Link
            href="/guias/camaras-interior/"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Interior
          </Link>
          <Link
            href="/guias/camaras-exterior-wifi/"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Exterior
          </Link>
          <Link
            href="/guias/sistemas-poe-grabadores-nvr/"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            PoE y NVR
          </Link>
          <Link
            href="/guias/discos-duros-videovigilancia/"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Discos y MicroSD
          </Link>
          <Link
            href="/guias/"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Todas las Guías
          </Link>
          <Link
            href="/buscador/"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Buscar
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-1.5 font-mono text-xs font-bold text-emerald-300 transition-colors hover:bg-emerald-500/25"
          >
            <span className="rec-dot" />
            Asesor IA
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-800 bg-[#07111d] px-4 py-4 lg:hidden">
          <div className="grid gap-2">
            <Link
              href="/calculadora/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-sky-500/15 border border-sky-400/30 px-4 py-2.5 text-sm font-bold text-sky-300"
            >
              ⏱️ Calculadora de Días de Grabación
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/guias/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
              >
                {c.icon} {c.name}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-slate-800 pt-3">
              <Link
                href="/buscador/"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-xl border border-white/15 px-3 py-2 text-center text-sm font-semibold text-white"
              >
                Buscador
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openChat();
                }}
                className="flex-1 rounded-xl bg-emerald-500 px-3 py-2 text-center text-sm font-bold text-[#07111d]"
              >
                Chat Asesor
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
