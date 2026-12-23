"use client";

import { useState } from "react";

type ModeTab = "night" | "codec";

export default function SurveillanceTechComparator() {
  const [tab, setTab] = useState<ModeTab>("night");
  const [slider, setSlider] = useState<number>(52);

  return (
    <section className="wrap py-14" data-reveal="">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">Laboratorio Técnico Interactivo</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Compara visión nocturna y compresión de vídeo en segundos
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setTab("night")}
            className={`rounded-lg px-4 py-2 font-mono text-xs font-bold transition-colors ${
              tab === "night"
                ? "bg-[#07111d] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🌙 IR 850nm vs ColorX F1.0
          </button>
          <button
            type="button"
            onClick={() => setTab("codec")}
            className={`rounded-lg px-4 py-2 font-mono text-xs font-bold transition-colors ${
              tab === "codec"
                ? "bg-[#07111d] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🗜️ H.264 vs H.265+
          </button>
        </div>
      </div>

      {tab === "night" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-800 bg-[#07111d] p-6 text-white">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase">
              <span className="text-slate-300">Infrarrojo Clásico (IR 850 nm)</span>
              <span className="text-emerald-300">ColorX / ColorPro (Apertura F1.0)</span>
            </div>

            <div className="relative mt-4 h-44 overflow-hidden rounded-xl border border-white/10">
              {/* Right Layer: ColorX F1.0 */}
              <div
                className="absolute inset-0 flex items-center justify-end bg-gradient-to-br from-[#0c2e4e] via-[#0f4c5c] to-[#14532d] p-5 text-right"
              >
                <div className="max-w-[52%]">
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-200">
                    COLOR REAL SIN FOCOS
                  </span>
                  <p className="mt-2 font-display text-lg font-extrabold text-white">
                    Color de ropa y coche visibles
                  </p>
                  <p className="mt-1 text-xs text-slate-200">
                    Sensor 1/1.8&quot; F1.0: captura 4x más luz residual sin atraer insectos ni delatar la cámara.
                  </p>
                </div>
              </div>

              {/* Left Layer: Classic IR */}
              <div
                className="absolute inset-0 flex items-center justify-start bg-gradient-to-br from-zinc-900 via-neutral-800 to-zinc-700 p-5"
                style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
              >
                <div className="max-w-[52%]">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-zinc-200">
                    BLANCO Y NEGRO 0 LUX
                  </span>
                  <p className="mt-2 font-display text-lg font-extrabold text-white">
                    Funciona en oscuridad total
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    LEDs infrarrojos de 850 nm: alcance 25–30 m incluso sin farolas, pero pierde el color real.
                  </p>
                </div>
              </div>

              {/* Divider handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-sky-400 shadow-[0_0_12px_#38bdf8]"
                style={{ left: `${slider}%` }}
              />
            </div>

            <div className="mt-4">
              <label htmlFor="night-slider" className="sr-only">
                Deslizar comparativa nocturna
              </label>
              <input
                id="night-slider"
                type="range"
                min={10}
                max={90}
                value={slider}
                onChange={(e) => setSlider(Number(e.target.value))}
                className="w-full accent-[#0ea5e9]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 grid gap-3">
            <div className="tech-card p-5">
              <p className="font-mono text-xs font-bold uppercase text-slate-500">
                Cuándo elegir Infrarrojos (IR)
              </p>
              <p className="mt-1.5 text-sm text-slate-700">
                Garajes cerrados, sótanos o fincas con <strong>0 lux absolutos</strong> donde no hay
                ni una farola cercana. Modelos clave: <strong>Reolink RLC-810A</strong>,{" "}
                <strong>Tapo C210</strong>.
              </p>
            </div>
            <div className="tech-card p-5">
              <p className="font-mono text-xs font-bold uppercase text-emerald-700">
                Cuándo elegir ColorX / ColorPro F1.0
              </p>
              <p className="mt-1.5 text-sm text-slate-700">
                Fachadas urbanas, porches y jardines con algo de luz ambiental: ahorra hasta{" "}
                <strong>30% de batería</strong> en solares y captura colores de vehículos y prendas.
                Modelos clave: <strong>Tapo C325WB</strong>, <strong>Reolink Argus 4 Pro</strong>,{" "}
                <strong>eufyCam S3 Pro</strong>.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            {
              name: "H.264 (AVC)",
              gbPerDay: "44,2 GB / día",
              daysIn128: "2,6 días en 128 GB",
              bar: "100%",
              color: "bg-slate-400",
              desc: "Máxima compatibilidad con navegadores antiguos y reproductores, pero consume el doble de microSD y disco NVR.",
            },
            {
              name: "H.265 (HEVC)",
              gbPerDay: "26,5 GB / día",
              daysIn128: "4,4 días en 128 GB",
              bar: "60%",
              color: "bg-[#0ea5e9]",
              desc: "El estándar recomendado en cámaras 2K y 4K modernas (Reolink, EZVIZ, Xiaomi): ahorra ~40% de almacenamiento con igual nitidez.",
            },
            {
              name: "H.265+ / Smart",
              gbPerDay: "18,6 GB / día",
              daysIn128: "6,2 días en 128 GB",
              bar: "42%",
              color: "bg-[#10b981]",
              desc: "Comprime el fondo estático de la escena y prioriza objetos en movimiento. Ideal en NVR Hikvision/ANNKE y largas retenciones.",
            },
          ].map((c) => (
            <div key={c.name} className="tech-card spot p-6">
              <p className="font-mono text-xs font-bold uppercase text-slate-500">
                Ejemplo: 1 cámara 2K · 15 fps · 24/7
              </p>
              <h3 className="mt-1.5 font-display text-xl font-extrabold text-slate-900">
                {c.name}
              </h3>
              <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${c.color}`} style={{ width: c.bar }} />
              </div>
              <div className="mt-3 flex items-baseline justify-between font-mono text-xs">
                <span className="font-bold text-slate-800">{c.gbPerDay}</span>
                <span className="font-bold text-[#0284c7]">{c.daysIn128}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{c.desc}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
