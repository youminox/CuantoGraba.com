import type { Metadata } from "next";
import Link from "next/link";
import StorageCalculator from "@/components/StorageCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: {
    absolute: `Calculadora de Grabación de Cámaras de Seguridad (MicroSD y NVR) | ${SITE_DOMAIN}`,
  },
  description:
    "Calcula exactamente cuántas horas y días de vídeo graba una tarjeta microSD (32 GB a 512 GB) o un disco duro NVR (1 TB a 16 TB) según cámaras, resolución, FPS, bitrate y H.265.",
  alternates: { canonical: `${SITE_URL}/calculadora/` },
  robots: { index: true, follow: true },
};

export default function CalculadoraPage() {
  return (
    <div className="pb-20">
      <header className="cg-stage border-b border-slate-800 py-12">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="mb-4 flex items-center gap-2 font-mono text-xs text-slate-300">
            <Link href="/" className="hover:text-[#38bdf8]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-sky-300">Calculadora de Grabación</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            <span className="rec-dot" />
            CuantoGraba Studio · Cálculo Real GiB/TiB
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Calculadora de Almacenamiento para Cámaras de Seguridad
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Simula cuántos días y horas graba tu instalación con tarjetas microSD o grabadores NVR
            ajustando resolución, compresión H.264/H.265/H.265+, FPS, velocidad de bits y modalidad
            continua o por eventos.
          </p>
        </div>
      </header>

      <StorageCalculator />

      <section className="wrap mt-8 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Tabla rápida de referencia (1 cámara en grabación continua 24/7 con H.265 a 15 fps)
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#07111d] font-mono text-xs uppercase text-[#38bdf8]">
                <tr>
                  <th className="px-4 py-3">Resolución</th>
                  <th className="px-4 py-3">Bitrate H.265 típico</th>
                  <th className="px-4 py-3">Consumo / día</th>
                  <th className="px-4 py-3">MicroSD 128 GB</th>
                  <th className="px-4 py-3">MicroSD 256 GB</th>
                  <th className="px-4 py-3">Disco NVR 2 TB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3 font-semibold">1080p Full HD (2 MP)</td>
                  <td className="px-4 py-3">1.024 kbps</td>
                  <td className="px-4 py-3">~11,9 GB/día</td>
                  <td className="px-4 py-3 font-bold text-[#0284c7]">~9,7 días</td>
                  <td className="px-4 py-3 font-bold text-[#0284c7]">~19,4 días</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">~152 días</td>
                </tr>
                <tr className="bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold">2K QHD (3–4 MP)</td>
                  <td className="px-4 py-3">1.664 kbps</td>
                  <td className="px-4 py-3">~19,4 GB/día</td>
                  <td className="px-4 py-3 font-bold text-[#0284c7]">~6,0 días</td>
                  <td className="px-4 py-3 font-bold text-[#0284c7]">~11,9 días</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">~93 días</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">3K Ultra (5 MP)</td>
                  <td className="px-4 py-3">2.176 kbps</td>
                  <td className="px-4 py-3">~25,4 GB/día</td>
                  <td className="px-4 py-3 font-bold text-[#0284c7]">~4,6 días</td>
                  <td className="px-4 py-3 font-bold text-[#0284c7]">~9,1 días</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">~71 días</td>
                </tr>
                <tr className="bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold">4K UHD (8 MP)</td>
                  <td className="px-4 py-3">3.200 kbps</td>
                  <td className="px-4 py-3">~37,3 GB/día</td>
                  <td className="px-4 py-3 font-bold text-[#0284c7]">~3,1 días</td>
                  <td className="px-4 py-3 font-bold text-[#0284c7]">~6,2 días</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">~48 días</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <AmazonProductCard product={FEATURED_AMAZON_CATALOG["tarjetas-microsd-camaras"][0]} compact />
          <AmazonProductCard product={FEATURED_AMAZON_CATALOG["discos-duros-videovigilancia"][0]} compact />
          <AmazonProductCard product={FEATURED_AMAZON_CATALOG["discos-duros-videovigilancia"][1]} compact />
        </div>
      </section>
    </div>
  );
}
