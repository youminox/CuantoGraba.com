"use client";

import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";

type StorageMedium = "microsd" | "hdd";
type ResolutionId = "1080p" | "2k" | "3k" | "4k" | "dual16mp";
type CodecId = "h264" | "h265" | "h265plus";
type BitrateMode = "cbr" | "vbr";
type RecordingMode = "continuous" | "scheduled12" | "motion_low" | "motion_med" | "motion_high";

const MICROSD_CAPACITIES_GB = [32, 64, 128, 256, 512];
const HDD_CAPACITIES_GB = [500, 1000, 2000, 4000, 6000, 8000, 12000, 16000];

const RESOLUTION_META: Record<
  ResolutionId,
  { label: string; short: string; baseKbpsH264At15: number }
> = {
  "1080p": { label: "1080p Full HD (2 MP)", short: "1080p", baseKbpsH264At15: 2048 },
  "2k": { label: "2K QHD (3–4 MP)", short: "2K QHD", baseKbpsH264At15: 3200 },
  "3k": { label: "3K Ultra (5 MP)", short: "3K 5MP", baseKbpsH264At15: 4200 },
  "4k": { label: "4K UHD (8 MP)", short: "4K UHD", baseKbpsH264At15: 6144 },
  dual16mp: { label: "Doble Lente 16 MP (Duo)", short: "16MP Dual", baseKbpsH264At15: 9200 },
};

const CODEC_FACTOR: Record<CodecId, { label: string; multiplier: number; savingText: string }> = {
  h264: { label: "H.264 (Clásico)", multiplier: 1.0, savingText: "Base 100%" },
  h265: { label: "H.265 / HEVC", multiplier: 0.6, savingText: "-40% espacio" },
  h265plus: { label: "H.265+ / Smart Codec", multiplier: 0.42, savingText: "-58% espacio" },
};

const MODE_HOURS_PER_DAY: Record<
  RecordingMode,
  { label: string; hoursPerDay: number; detail: string }
> = {
  continuous: {
    label: "Continua 24/7",
    hoursPerDay: 24,
    detail: "Graba ininterrumpidamente las 24 horas del día.",
  },
  scheduled12: {
    label: "Horario programado (12 h/día)",
    hoursPerDay: 12,
    detail: "Por ejemplo, solo de noche o al cerrar negocio.",
  },
  motion_low: {
    label: "Eventos IA · Tráfico bajo (~5%)",
    hoursPerDay: 1.2,
    detail: "Piso vacío o segunda residencia (~1,2 h efectivas/día).",
  },
  motion_med: {
    label: "Eventos IA · Tráfico medio (~15%)",
    hoursPerDay: 3.6,
    detail: "Vivienda familiar habitual o patio (~3,6 h/día).",
  },
  motion_high: {
    label: "Eventos IA · Tráfico alto (~30%)",
    hoursPerDay: 7.2,
    detail: "Entrada con calle, mascotas o comercio (~7,2 h/día).",
  },
};

function formatCapacity(gb: number): string {
  return gb >= 1000 ? `${gb / 1000} TB` : `${gb} GB`;
}

export default function StorageCalculator({ embedded = false }: { embedded?: boolean }) {
  const [medium, setMedium] = useState<StorageMedium>("microsd");
  const [capacityGb, setCapacityGb] = useState<number>(128);
  const [cameras, setCameras] = useState<number>(1);
  const [resolution, setResolution] = useState<ResolutionId>("2k");
  const [fps, setFps] = useState<number>(15);
  const [codec, setCodec] = useState<CodecId>("h265");
  const [bitrateMode, setBitrateMode] = useState<BitrateMode>("vbr");
  const [customBitrate, setCustomBitrate] = useState<number | null>(null);
  const [recordingMode, setRecordingMode] = useState<RecordingMode>("continuous");
  const [includeAudioSubstream, setIncludeAudioSubstream] = useState<boolean>(true);

  const handleMediumChange = (next: StorageMedium) => {
    setMedium(next);
    if (next === "microsd") {
      setCapacityGb(128);
      setCameras(1);
    } else {
      setCapacityGb(4000);
      setCameras(4);
    }
  };

  const autoBitrateKbps = useMemo(() => {
    const resBase = RESOLUTION_META[resolution].baseKbpsH264At15;
    const fpsFactor = Math.pow(fps / 15, 0.72);
    const codecMult = CODEC_FACTOR[codec].multiplier;
    const vbrMult = bitrateMode === "vbr" ? 0.85 : 1.0;
    const raw = Math.round((resBase * fpsFactor * codecMult * vbrMult) / 64) * 64;
    return Math.max(512, Math.min(16384, raw));
  }, [resolution, fps, codec, bitrateMode]);

  const effectiveBitrateKbps = customBitrate ?? autoBitrateKbps;

  const results = useMemo(() => {
    // Real usable storage accounts for decimal-to-binary GiB/TiB conversion + filesystem/NVR metadata (~90.5%)
    const usableGb = capacityGb * 0.905;
    const overhead = includeAudioSubstream ? 1.08 : 1.0;
    const perCameraKbps = effectiveBitrateKbps * overhead;
    const totalKbps = perCameraKbps * cameras;

    // 1 kbps = 0.00045 GB/hour -> (kbps / 8) * 3600 / 1,000,000 = kbps * 0.00045
    const gbPerHour = totalKbps * 0.00045;
    const activeHoursPerDay = MODE_HOURS_PER_DAY[recordingMode].hoursPerDay;
    const gbPerDay = gbPerHour * activeHoursPerDay;

    const totalRecordingHours = gbPerHour > 0 ? usableGb / gbPerHour : 0;
    const totalDays = gbPerDay > 0 ? usableGb / gbPerDay : 0;
    const wholeDays = Math.floor(totalDays);
    const remHours = Math.round((totalDays - wholeDays) * 24);
    const uploadMbps = Number((totalKbps / 1000).toFixed(2));
    const neededGbFor30Days = gbPerDay * 30 / 0.905;

    // Recommended storage hardware for Amazon
    const recommendation =
      medium === "microsd"
        ? totalDays < 7 || recordingMode === "continuous"
          ? {
              badge: "🏆 Recomendada para Grabación Continua 24/7",
              title:
                neededGbFor30Days > 190
                  ? "Samsung PRO Endurance 256 GB microSDXC (Hasta 140.160 h)"
                  : "Samsung PRO Endurance 128 GB microSDXC (V30 / U3)",
              reason:
                "Evita bloqueos en solo lectura frente a tarjetas normales gracias a su memoria NAND de grado vigilancia.",
              queryES:
                neededGbFor30Days > 190
                  ? "Samsung PRO Endurance 256GB microSD"
                  : "Samsung PRO Endurance 128GB microSD",
              queryUS:
                neededGbFor30Days > 190
                  ? "Samsung PRO Endurance 256GB microSDXC"
                  : "Samsung PRO Endurance 128GB microSDXC",
            }
          : {
              badge: "🛡️ Alta Durabilidad Exterior y Eventos",
              title: "SanDisk High Endurance 128 GB / 256 GB microSDXC",
              reason:
                "Excelente coste por GB para cámaras Wi-Fi de interior/exterior grabando eventos o bucles semanales.",
              queryES: "SanDisk High Endurance 128GB 256GB microSD",
              queryUS: "SanDisk High Endurance 128GB 256GB microSDXC",
            }
        : neededGbFor30Days > 6000
        ? {
            badge: "💾 Alta Retención 4K Multi-Cámara",
            title: "WD Purple Pro 8TB / 12TB CMR (7200 RPM · AllFrame AI)",
            reason: `Para alcanzar 30 días completos con ${cameras} cámaras necesitas aprox. ${(neededGbFor30Days / 1000).toFixed(1)} TB brutos en tecnología CMR 24/7.`,
            queryES: "WD Purple Pro 8TB 12TB disco duro videovigilancia",
            queryUS: "WD Purple Pro 8TB 12TB surveillance hard drive CMR",
          }
        : neededGbFor30Days > 2500
        ? {
            badge: "🏆 Equilibrio Óptimo NVR 24/7",
            title: "Western Digital WD Purple 4TB / 6TB CMR (AllFrame 4K)",
            reason: `Ideal para tus ${cameras} cámaras sin pérdida de fotogramas ni desgaste prematuro en escritura continua.`,
            queryES: "WD Purple 4TB disco duro videovigilancia",
            queryUS: "WD Purple 4TB surveillance internal hard drive",
          }
        : {
            badge: "⚡ NVR Doméstico Silencioso",
            title: "Seagate SkyHawk 2TB / 4TB (Firmware ImagePerfect CMR)",
            reason:
              "Funcionamiento fresco y silencioso para grabadores NVR domésticos de 2 a 4 cámaras.",
            queryES: "Seagate SkyHawk 2TB 4TB disco duro vigilancia",
            queryUS: "Seagate SkyHawk 2TB 4TB surveillance hard drive",
          };

    return {
      usableGb,
      gbPerHour,
      gbPerDay,
      totalRecordingHours,
      totalDays,
      wholeDays,
      remHours,
      uploadMbps,
      neededGbFor30Days,
      rgpdAlert: totalDays > 30,
      recommendation,
    };
  }, [capacityGb, cameras, effectiveBitrateKbps, includeAudioSubstream, medium, recordingMode]);

  const capacities = medium === "microsd" ? MICROSD_CAPACITIES_GB : HDD_CAPACITIES_GB;

  return (
    <section
      id="calculadora"
      className={embedded ? "scroll-mt-24" : "wrap py-10"}
      aria-label="Calculadora interactiva de almacenamiento de cámaras de seguridad"
    >
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10">
        {/* Top Console Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#07111d] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <span className="rec-dot" />
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
                CuantoGraba Studio · Motor de Cálculo Real GiB/TiB
              </p>
              <h2 className="font-display text-lg font-extrabold sm:text-xl">
                Calculadora de Horas y Días de Grabación
              </h2>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => handleMediumChange("microsd")}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                medium === "microsd"
                  ? "bg-[#0ea5e9] text-[#07111d]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              ⚡ Tarjeta microSD
            </button>
            <button
              type="button"
              onClick={() => handleMediumChange("hdd")}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                medium === "hdd"
                  ? "bg-[#0ea5e9] text-[#07111d]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              💾 Disco Duro NVR / NAS
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
            {/* Capacity Selector */}
            <div>
              <div className="flex items-center justify-between">
                <label className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600">
                  1. Capacidad de {medium === "microsd" ? "Tarjeta microSD" : "Disco Duro (NVR/DVR/NAS)"}
                </label>
                <span className="font-mono text-xs font-semibold text-sky-700">
                  Útil real: {results.usableGb >= 1000 ? `${(results.usableGb / 1000).toFixed(2)} TB` : `${results.usableGb.toFixed(0)} GB`}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {capacities.map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => setCapacityGb(cap)}
                    className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition-all ${
                      capacityGb === cap
                        ? "border-[#0ea5e9] bg-sky-50 text-[#0284c7] shadow-xs"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {formatCapacity(cap)}
                  </button>
                ))}
              </div>
            </div>

            {/* Cameras + Resolution + FPS */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="cg-cameras"
                    className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    2. Cantidad de Cámaras
                  </label>
                  <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    {cameras} {cameras === 1 ? "cámara" : "cámaras"}
                  </span>
                </div>
                <input
                  id="cg-cameras"
                  type="range"
                  min={1}
                  max={medium === "microsd" ? 4 : 32}
                  value={cameras}
                  onChange={(e) => setCameras(Number(e.target.value))}
                  className="mt-3 w-full accent-[#0ea5e9]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                  <span>1 cám.</span>
                  <span>{medium === "microsd" ? "4 cám. (Hub)" : "16 cám."}</span>
                  <span>{medium === "microsd" ? "Máx. Hub" : "32 cám."}</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cg-resolution"
                  className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  3. Resolución de Vídeo
                </label>
                <select
                  id="cg-resolution"
                  value={resolution}
                  onChange={(e) => {
                    setResolution(e.target.value as ResolutionId);
                    setCustomBitrate(null);
                  }}
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:border-[#0ea5e9] focus:outline-none"
                >
                  {(Object.keys(RESOLUTION_META) as ResolutionId[]).map((rKey) => (
                    <option key={rKey} value={rKey}>
                      {RESOLUTION_META[rKey].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Codec & FPS */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600">
                  4. Compresión (Códec)
                </label>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {(Object.keys(CODEC_FACTOR) as CodecId[]).map((cKey) => (
                    <button
                      key={cKey}
                      type="button"
                      onClick={() => {
                        setCodec(cKey);
                        setCustomBitrate(null);
                      }}
                      className={`rounded-xl border px-2 py-2 text-center transition-all ${
                        codec === cKey
                          ? "border-[#0ea5e9] bg-sky-50 text-[#0284c7]"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <span className="block font-mono text-xs font-bold">
                        {cKey === "h264" ? "H.264" : cKey === "h265" ? "H.265" : "H.265+"}
                      </span>
                      <span className="block text-[10px] text-slate-500">
                        {CODEC_FACTOR[cKey].savingText}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600">
                  5. Fotogramas (FPS) y Tasa
                </label>
                <div className="mt-2 flex items-center gap-2">
                  <select
                    aria-label="Fotogramas por segundo"
                    value={fps}
                    onChange={(e) => {
                      setFps(Number(e.target.value));
                      setCustomBitrate(null);
                    }}
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800"
                  >
                    {[10, 15, 20, 25, 30].map((v) => (
                      <option key={v} value={v}>
                        {v} FPS {v === 15 ? "(Estándar CCTV)" : v === 25 ? "(Fluido PAL)" : ""}
                      </option>
                    ))}
                  </select>
                  <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                    {(["vbr", "cbr"] as BitrateMode[]).map((bm) => (
                      <button
                        key={bm}
                        type="button"
                        onClick={() => {
                          setBitrateMode(bm);
                          setCustomBitrate(null);
                        }}
                        className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                          bitrateMode === bm
                            ? "bg-slate-900 text-white"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {bm}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bitrate Slider */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="cg-bitrate"
                  className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  6. Velocidad de Bits (Bitrate por cámara)
                </label>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-extrabold text-[#0284c7]">
                    {effectiveBitrateKbps.toLocaleString("es-ES")} kbps ({(effectiveBitrateKbps / 1000).toFixed(2)} Mbps)
                  </span>
                  {customBitrate !== null && (
                    <button
                      type="button"
                      onClick={() => setCustomBitrate(null)}
                      className="text-[11px] font-semibold text-slate-500 underline hover:text-slate-900"
                    >
                      Auto
                    </button>
                  )}
                </div>
              </div>
              <input
                id="cg-bitrate"
                type="range"
                min={512}
                max={12288}
                step={128}
                value={effectiveBitrateKbps}
                onChange={(e) => setCustomBitrate(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#0ea5e9]"
              />
            </div>

            {/* Recording Mode */}
            <div>
              <label
                htmlFor="cg-mode"
                className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                7. Modalidad de Grabación
              </label>
              <select
                id="cg-mode"
                value={recordingMode}
                onChange={(e) => setRecordingMode(e.target.value as RecordingMode)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:border-[#0ea5e9] focus:outline-none"
              >
                {(Object.keys(MODE_HOURS_PER_DAY) as RecordingMode[]).map((mKey) => (
                  <option key={mKey} value={mKey}>
                    {MODE_HOURS_PER_DAY[mKey].label}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-slate-500">
                {MODE_HOURS_PER_DAY[recordingMode].detail}
              </p>

              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={includeAudioSubstream}
                  onChange={(e) => setIncludeAudioSubstream(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0ea5e9]"
                />
                Incluir audio bidireccional + margen Sub-Stream (+8% real)
              </label>
            </div>
          </div>

          {/* Live Results Panel */}
          <div className="flex flex-col justify-between border-t border-slate-200 bg-gradient-to-br from-[#07111d] via-[#0c1c31] to-[#0a192c] p-6 text-white sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                Resultado Estimado de Retención
              </p>

              <div className="mt-4 rounded-2xl border border-sky-400/30 bg-white/5 p-5 backdrop-blur-sm">
                <p className="font-mono text-[11px] uppercase text-slate-300">
                  Autonomía antes de sobrescritura en bucle
                </p>
                <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {results.wholeDays >= 1 ? (
                    <>
                      {results.wholeDays}{" "}
                      <span className="text-2xl text-[#38bdf8]">
                        {results.wholeDays === 1 ? "día" : "días"}
                      </span>
                      {results.remHours > 0 && (
                        <span className="ml-2 text-xl font-bold text-emerald-300">
                          {results.remHours} h
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      {Math.max(1, Math.round(results.totalRecordingHours))}{" "}
                      <span className="text-2xl text-[#38bdf8]">horas</span>
                    </>
                  )}
                </p>
                <p className="mt-2 font-mono text-xs text-slate-300">
                  Equivale a{" "}
                  <strong className="text-white">
                    {Math.round(results.totalRecordingHours).toLocaleString("es-ES")} horas
                  </strong>{" "}
                  totales de vídeo grabado efectivo.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-slate-400">Consumo Diario</p>
                  <p className="mt-1 font-mono text-base font-extrabold text-white">
                    {results.gbPerDay >= 1000
                      ? `${(results.gbPerDay / 1000).toFixed(2)} TB/día`
                      : `${results.gbPerDay.toFixed(1)} GB/día`}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-slate-400">Consumo por Hora</p>
                  <p className="mt-1 font-mono text-base font-extrabold text-white">
                    {results.gbPerHour.toFixed(2)} GB/h
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-slate-400">Ancho de Banda</p>
                  <p className="mt-1 font-mono text-base font-extrabold text-sky-300">
                    {results.uploadMbps} Mbps
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-slate-400">Para 30 Días</p>
                  <p className="mt-1 font-mono text-base font-extrabold text-amber-300">
                    {results.neededGbFor30Days >= 1000
                      ? `${(results.neededGbFor30Days / 1000).toFixed(1)} TB`
                      : `${Math.ceil(results.neededGbFor30Days)} GB`}
                  </p>
                </div>
              </div>

              {results.rgpdAlert && (
                <div className="mt-4 rounded-xl border border-amber-400/40 bg-amber-500/15 p-3.5 text-xs text-amber-100">
                  <strong>Aviso Normativa RGPD (España/UE):</strong> Tu capacidad supera los{" "}
                  <strong>30 días</strong>. Si grabas zonas con terceros, empleados o accesos
                  comunes, configura el borrado automático a un máximo de 30 días.
                </div>
              )}
            </div>

            {/* Dynamic Amazon Recommendation */}
            <div className="mt-6 rounded-2xl border border-white/15 bg-white p-4 text-slate-900">
              <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                {results.recommendation.badge}
              </span>
              <p className="mt-2 font-display text-sm font-extrabold text-slate-900">
                {results.recommendation.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {results.recommendation.reason}
              </p>
              <div className="mt-3">
                <AmazonButton
                  spec={{
                    queryES: results.recommendation.queryES,
                    queryUS: results.recommendation.queryUS,
                  }}
                  label="Ver opción en Amazon"
                  compact
                  trackCategory="calculadora"
                  trackTitle={results.recommendation.title}
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  openChat(
                    `Tengo ${cameras} cámaras en ${RESOLUTION_META[resolution].short} (${CODEC_FACTOR[codec].label}) con ${formatCapacity(capacityGb)}. ¿Qué modelo exacto de cámara y almacenamiento me recomiendas?`
                  )
                }
                className="mt-3 block text-xs font-semibold text-[#0284c7] hover:underline"
              >
                ¿Dudas con tu instalación? Consultar en el Chat Asesor →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
