import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import type { ClusterDef } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export const CARDS_PER_PAGE = 24;

export default function ClusterHubView({
  cluster,
  articles,
  currentPage,
  totalPages,
}: {
  cluster: ClusterDef;
  articles: ArticleCardDTO[];
  currentPage: number;
  totalPages: number;
}) {
  const start = (currentPage - 1) * CARDS_PER_PAGE;
  const pageArticles = articles.slice(start, start + CARDS_PER_PAGE);
  const amazonPicks =
    FEATURED_AMAZON_CATALOG[cluster.id] || FEATURED_AMAZON_CATALOG["camaras-interior"];

  return (
    <div className="pb-20">
      <header className="cg-stage border-b border-slate-800 py-14">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            aria-label="Migas de pan"
            className="mb-4 flex items-center gap-2 font-mono text-xs text-slate-300"
          >
            <Link href="/" className="hover:text-[#38bdf8]">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/guias/" className="hover:text-[#38bdf8]">
              Guías
            </Link>
            <span>/</span>
            <span className="text-sky-300">{cluster.shortName}</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-3.5 py-1 font-mono text-xs font-bold text-sky-300">
            {cluster.icon} Silo Especializado · {articles.length} guías activas
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            {cluster.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300 sm:text-lg">
            {cluster.description}
          </p>
        </div>
      </header>

      <div className="wrap mt-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pageArticles.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="tech-card spot flex flex-col overflow-hidden"
            >
              {art.requiresImage && art.image ? (
                <div className="aspect-[3/2] w-full overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              ) : (
                <div className="h-1.5 w-full bg-gradient-to-r from-[#0ea5e9] via-[#10b981] to-[#f59e0b]" />
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      art.type === "transactional"
                        ? "bg-amber-50 text-amber-800 border border-amber-200"
                        : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    }`}
                  >
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Técnica"}
                  </span>
                  <span className="text-slate-400">{art.readTime}</span>
                </div>

                <h2 className="mt-3 font-display text-lg font-extrabold leading-snug text-slate-900">
                  {art.title}
                </h2>
                <p className="mt-2 flex-1 text-sm text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500">
                  <span>{art.updatedAt}</span>
                  <span className="font-bold text-[#0284c7]">Leer análisis →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Crawlable Clean HTML Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación de categoría"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              const href = p === 1 ? `/guias/${cluster.id}/` : `/guias/${cluster.id}/pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  aria-current={p === currentPage ? "page" : undefined}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-bold transition-colors ${
                    p === currentPage
                      ? "bg-[#07111d] text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#0ea5e9]"
                  }`}
                >
                  Página {p}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Contextual Amazon Recommendations for this Cluster */}
        <section className="mt-16 border-t border-slate-200 pt-12">
          <span className="eyebrow">Selección Destacada en Amazon</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
            Equipos recomendados en {cluster.shortName}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {amazonPicks.map((prod) => (
              <AmazonProductCard key={prod.id} product={prod} compact />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
