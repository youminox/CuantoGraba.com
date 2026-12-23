import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: { absolute: `Todas las Categorías de Videovigilancia y Almacenamiento | ${SITE_DOMAIN}` },
  description:
    "Explora los 8 silos temáticos de CuantoGraba.com: cámaras Wi-Fi de interior y exterior, solares y 4G, kits PoE NVR, timbres con vídeo, discos duros CMR, tarjetas microSD Endurance y respaldo SAI.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasIndexPage() {
  const published = getPublishedArticleIndex();
  const counts = new Map<string, number>();
  for (const a of published) {
    counts.set(a.cluster, (counts.get(a.cluster) || 0) + 1);
  }

  return (
    <div className="pb-20">
      <header className="cg-stage border-b border-slate-800 py-14">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Directorio de Guías y Comparativas
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Accede a cualquiera de nuestros 8 silos especializados con análisis reales de Amazon y
            tutoriales técnicos de retención de vídeo.
          </p>
        </div>
      </header>

      <div className="wrap mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {CLUSTERS.map((c) => (
          <Link
            key={c.id}
            href={`/guias/${c.id}/`}
            className="tech-card spot flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-3xl">{c.icon}</span>
                <span className="rounded-full bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#0284c7]">
                  {counts.get(c.id) || 0} artículos
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-extrabold text-slate-900">
                {c.name}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{c.description}</p>
            </div>
            <p className="mt-5 font-mono text-xs font-bold text-[#0284c7]">
              Abrir categoría →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
