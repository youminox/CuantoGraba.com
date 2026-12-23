import type { Metadata } from "next";
import Link from "next/link";
import SplitHeading from "@/components/SplitHeading";
import StorageCalculator from "@/components/StorageCalculator";
import SurveillanceTechComparator from "@/components/SurveillanceTechComparator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_DOMAIN} — Calculadora de Grabación, Cámaras de Seguridad y Almacenamiento`,
  },
  description:
    "Calcula cuántas horas o días graba tu cámara de seguridad en microSD o disco duro NVR. Comparativas reales de Reolink, Tapo, EZVIZ, Eufy, Xiaomi, Ring, WD Purple y Samsung PRO Endurance.",
  alternates: { canonical: `${SITE_URL}/` },
  robots: { index: true, follow: true },
};

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const topInformational = published
    .filter((a) => a.type === "informational")
    .slice(0, 8);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_DOMAIN,
        inLanguage: "es",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/buscador/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.fullName,
          alternateName: LEGAL_OWNER.publicName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* Hero Stage */}
      <section className="cg-stage border-b border-slate-800 py-14 sm:py-20">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
              <span className="rec-dot" />
              Guía Independiente de Videovigilancia y Almacenamiento
            </span>

            <SplitHeading
              as="h1"
              text="Calcula cuánto graba tu cámara y elige el sistema de seguridad exacto"
              highlight="graba"
              className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]"
            />

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Estima con rigor técnico cuántas horas o días caben en tu tarjeta microSD o disco duro
              NVR según resolución, H.265, FPS y grabación 24/7. Compara cámaras reales de{" "}
              <strong className="text-white">
                Reolink, TP-Link Tapo, EZVIZ, Eufy, Xiaomi y Ring
              </strong>{" "}
              sin cuotas ocultas.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#calculadora" data-magnetic="" className="btn btn-cyan shine text-sm">
                Abrir Calculadora de Grabación
              </a>
              <a href="#analisis-destacados" className="btn btn-glass text-sm">
                Ver Rankings y Análisis ({featuredWithPhotos.length})
              </a>
              <Link href="/guias/" className="btn btn-glass text-sm">
                Explorar 8 Categorías
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "Cálculo Real GiB/TiB", v: "microSD 32 GB a NVR 16 TB" },
              { k: "Comparativas Reales", v: "Amazon España y USA/Latam" },
              { k: "Guías Activas Hoy", v: `${published.length} análisis y tutoriales` },
              { k: "Enfoque Sin Cuotas", v: "Grabación local, PoE y Solar" },
            ].map((stat) => (
              <div
                key={stat.k}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 backdrop-blur-sm"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  {stat.k}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-white">{stat.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Calculator (Above the fold / Immediate retention) */}
      <div className="wrap -mt-6 relative z-20">
        <StorageCalculator embedded />
      </div>

      {/* MANDATORY HOME PHOTO GALLERY: Exclusively the 20 Transactional Articles with Real .webp < 100 KB Photos */}
      {featuredWithPhotos.length > 0 && (
        <section id="analisis-destacados" className="wrap py-16 scroll-mt-20" data-reveal="">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Comparativas y Análisis con Pruebas Visuales</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Rankings y modelos estrella en Amazon
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Selección editorial de las mejores cámaras de vigilancia, kits PoE, timbres, discos
                duros 24/7 y tarjetas microSD High Endurance evaluados por retención real y calidad-precio.
              </p>
            </div>
            <Link
              href="/guias/"
              className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284c7] hover:underline"
            >
              Ver catálogo completo →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredWithPhotos.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="tech-card spot group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {art.transactionalSubtype && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#07111d]/88 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-amber-300 backdrop-blur-sm">
                      {SUBTYPE_LABELS[art.transactionalSubtype]}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-extrabold leading-snug text-slate-900 group-hover:text-[#0284c7]">
                    {art.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {art.metaDescription}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 font-mono text-[10px] text-slate-500">
                    <span>{art.readTime}</span>
                    <span className="font-bold text-[#0284c7]">Ver análisis →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8 Thematic Clusters Silo Hub */}
      <section className="border-y border-slate-200 bg-white py-16" data-reveal="">
        <div className="wrap">
          <span className="eyebrow">Arquitectura por Especialidad</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Explora nuestras 8 áreas de videovigilancia y almacenamiento
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/guias/${c.id}/`}
                className="tech-card spot flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" aria-hidden="true">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                      {clusterCounts.get(c.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-slate-900">
                    {c.shortName}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{c.heroSummary}</p>
                </div>
                <p className="mt-4 font-mono text-xs font-bold text-[#0284c7]">
                  Explorar silo →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Night Vision & Codec Comparator */}
      <SurveillanceTechComparator />

      {/* Top Amazon Hardware Showcase */}
      <section className="wrap py-12" data-reveal="">
        <span className="eyebrow">Equipos Clave en Amazon</span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Selección rápida para empezar a grabar hoy sin cuotas
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <AmazonProductCard product={FEATURED_AMAZON_CATALOG["camaras-interior"][0]} />
          <AmazonProductCard product={FEATURED_AMAZON_CATALOG["discos-duros-videovigilancia"][0]} />
          <AmazonProductCard product={FEATURED_AMAZON_CATALOG["tarjetas-microsd-camaras"][0]} />
        </div>
      </section>

      {/* Pillar Informational Technical Guides */}
      {topInformational.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16" data-reveal="">
          <div className="wrap">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Base de Conocimiento Técnico</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Guías prácticas de configuración, retención y mantenimiento
                </h2>
              </div>
              <Link
                href="/buscador/"
                className="font-mono text-xs font-bold uppercase text-[#0284c7] hover:underline"
              >
                Buscar en todo el archivo →
              </Link>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {topInformational.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="tech-card spot flex flex-col p-5"
                >
                  <span className="font-mono text-[10px] font-bold uppercase text-emerald-700">
                    Guía Técnica · {art.readTime}
                  </span>
                  <h3 className="mt-2 font-display text-base font-extrabold text-slate-900">
                    {art.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs text-slate-600 line-clamp-3">
                    {art.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* E-E-A-T Editorial Authority Band */}
      <section className="wrap py-14">
        <div className="rounded-3xl border border-slate-800 bg-[#07111d] p-8 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                Rigor Técnico y Transparencia · {SITE_NAME}
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                Cómo evaluamos cámaras, grabadores NVR y soportes de almacenamiento
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                No copiamos fichas promocionales: comprobamos tasa real de bits en H.265/H.265+,
                compatibilidad real con RTSP/ONVIF, escritura CMR frente a SMR en discos NVR,
                ciclos de resistencia en tarjetas High/MAX Endurance y costes reales frente a planes
                en la nube.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link href="/sobre-nosotros/" className="btn btn-cyan text-xs">
                Ver Metodología
              </Link>
              <Link href="/carlos-eden-lingan-borja/" className="btn btn-glass text-xs">
                Sobre el Fundador
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
