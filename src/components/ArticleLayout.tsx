import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#07111d] text-xs uppercase tracking-wider text-[#38bdf8]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-slate-50/70" : "bg-white"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 text-slate-700 ${ci === 0 ? "font-semibold text-slate-900" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Safely renders inline HTML links (only internal relative href="/.../") and <strong> tags inside editorial paragraphs.
 */
function RichParagraph({ text }: { text: string }) {
  return (
    <p
      className="text-[15.5px] leading-[1.78] text-slate-700 [&_a]:font-semibold [&_a]:text-[#0284c7] [&_a]:underline [&_a]:decoration-sky-400/50 [&_a]:underline-offset-3 [&_a:hover]:text-[#07111d] [&_strong]:font-semibold [&_strong]:text-slate-900"
      dangerouslySetInnerHTML={{ __html: text }}
    />
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto =
    article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon =
    FEATURED_AMAZON_CATALOG[article.cluster] || FEATURED_AMAZON_CATALOG["camaras-interior"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Análisis técnico del modelo y alternativas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados cara a cara"
          : "Análisis detallado de modelos en Amazon",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  return (
    <div className="pb-20">
      <ReadingProgress />

      {/* Header Stage: Dual Variant (With Real Photo .webp < 100 KB vs Pure Technical Typography) */}
      <header className="cg-stage border-b border-slate-800 py-12 sm:py-16">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            aria-label="Migas de pan"
            className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300"
          >
            <Link href="/" className="hover:text-[#38bdf8]">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/guias/" className="hover:text-[#38bdf8]">
              Guías
            </Link>
            <span>/</span>
            <Link href={`/guias/${cluster.id}/`} className="hover:text-[#38bdf8]">
              {cluster.shortName}
            </Link>
          </nav>

          <div
            className={
              hasPhoto ? "grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]" : "max-w-4xl"
            }
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-[11px] font-bold text-sky-300">
                  {cluster.icon} {cluster.shortName}
                </span>
                {article.type === "transactional" && article.transactionalSubtype ? (
                  <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-bold text-amber-200">
                    {SUBTYPE_LABELS[article.transactionalSubtype]}
                  </span>
                ) : (
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-bold text-emerald-200">
                    Guía Técnica y Almacenamiento
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.7rem] lg:leading-[1.08]">
                {article.title}
              </h1>

              <p className="mt-4 text-base text-slate-300 sm:text-lg">{article.metaDescription}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-300">
                <span>Actualizado: {article.updatedAt}</span>
                <span>·</span>
                <span>{article.readTime}</span>
                <span>·</span>
                <span>Equipo Técnico {SITE_DOMAIN}</span>
              </div>

              {article.specsBadge && (
                <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {article.specsBadge.resolutionSpec && (
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase text-sky-300">
                        Resolución / Óptica
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        {article.specsBadge.resolutionSpec}
                      </p>
                    </div>
                  )}
                  {article.specsBadge.storageSpec && (
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase text-emerald-300">
                        Almacenamiento
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        {article.specsBadge.storageSpec}
                      </p>
                    </div>
                  )}
                  {article.specsBadge.connectivitySpec && (
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase text-amber-300">
                        Conectividad / Energía
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        {article.specsBadge.connectivitySpec}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  width={article.imageWidth || 840}
                  height={article.imageHeight || 560}
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Column + Sticky Sidebar */}
      <div className="wrap mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          {/* Transparent Amazon Affiliate Disclosure */}
          <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <strong>Transparencia:</strong> {SITE_DOMAIN} participa en el Programa de Afiliados de
            Amazon España y Amazon USA. Si adquieres un equipo mediante nuestros enlaces recibimos
            una pequeña comisión sin coste adicional para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="underline hover:text-slate-900">
              Ver aviso de afiliados
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict Box */}
          <section className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-6 shadow-xs">
            <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#0284c7]">
              {article.type === "transactional"
                ? "⚡ Veredicto Rápido y Puntos Clave"
                : "⚡ Respuesta Directa y Resumen Técnico"}
            </p>
            <div className="mt-2.5">
              <RichParagraph text={article.directAnswer} />
            </div>
          </section>

          {/* Table of Contents with Anchor Jump Links */}
          {tocItems.length >= 2 && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-7 rounded-2xl border border-slate-200 bg-white p-5"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Índice de contenidos
              </p>
              <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex items-baseline gap-2 text-slate-700 hover:text-[#0284c7] hover:underline"
                    >
                      <span className="font-mono text-xs font-bold text-[#0ea5e9]">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Transactional Top Comparison Table */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Tabla comparativa rápida de especificaciones
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Transactional Analyzed Products Cards */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="mt-10 scroll-mt-24 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {article.transactionalSubtype === "single-product"
                  ? "Ficha detallada del modelo y rivales directos en Amazon"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Análisis individual de los modelos enfrentados"
                  : "Análisis en profundidad de los modelos seleccionados"}
              </h2>

              {article.products.map((prod, idx) => (
                <div
                  key={`${prod.name}-${idx}`}
                  className="tech-card spot overflow-hidden border-slate-200 bg-white p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 font-mono text-xs font-bold text-amber-900">
                      #{idx + 1} · {prod.badge || prod.bestFor}
                    </span>
                    {prod.priceRange && (
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        Gama orientativa: {prod.priceRange}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                    {prod.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#0284c7]">
                    Ideal para: {prod.bestFor}
                  </p>

                  {(prod.resolutionSpec || prod.storageSpec || prod.connectivitySpec) && (
                    <div className="mt-4 grid gap-2 sm:grid-cols-3">
                      {prod.resolutionSpec && (
                        <div className="rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
                          <span className="block font-mono text-[10px] uppercase text-slate-400">
                            Resolución / Video
                          </span>
                          <span className="text-xs font-bold text-slate-800">
                            {prod.resolutionSpec}
                          </span>
                        </div>
                      )}
                      {prod.storageSpec && (
                        <div className="rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
                          <span className="block font-mono text-[10px] uppercase text-slate-400">
                            Grabación / Capacidad
                          </span>
                          <span className="text-xs font-bold text-slate-800">
                            {prod.storageSpec}
                          </span>
                        </div>
                      )}
                      {prod.connectivitySpec && (
                        <div className="rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
                          <span className="block font-mono text-[10px] uppercase text-slate-400">
                            Conexión / Alimentación
                          </span>
                          <span className="text-xs font-bold text-slate-800">
                            {prod.connectivitySpec}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-4">
                    <RichParagraph text={prod.analysis} />
                  </div>

                  {prod.keySpecs && prod.keySpecs.length > 0 && (
                    <ul className="mt-4 grid gap-1.5 sm:grid-cols-2 text-xs text-slate-700">
                      {prod.keySpecs.map((ks) => (
                        <li key={ks} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0ea5e9]" />
                          <span>{ks}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4">
                      <p className="font-mono text-xs font-bold uppercase text-emerald-800">
                        Puntos Fuertes
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-slate-700">
                        {prod.pros.map((p) => (
                          <li key={p} className="flex items-start gap-2">
                            <span className="font-bold text-emerald-600">+</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-4">
                      <p className="font-mono text-xs font-bold uppercase text-rose-800">
                        Aspectos a Considerar
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-slate-700">
                        {prod.cons.map((c) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="font-bold text-rose-600">−</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <AmazonButton
                      spec={{
                        queryES: prod.queryES,
                        queryUS: prod.queryUS,
                        asinES: prod.asinES,
                        asinUS: prod.asinUS,
                      }}
                      label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                      trackCategory={article.cluster}
                      trackTitle={prod.name}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Editorial Sections */}
          <div className="mt-10 space-y-9">
            {(article.sections || []).map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading);
              const isH3 = sec.level === 3;
              return (
                <section key={`${secId}-${idx}`} id={secId} className="scroll-mt-24 space-y-4">
                  {isH3 ? (
                    <h3 className="font-display text-xl font-extrabold text-slate-900">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="font-display text-2xl font-extrabold text-slate-900">
                      {sec.heading}
                    </h2>
                  )}

                  {(sec.paragraphs || []).map((p, pi) => (
                    <RichParagraph key={pi} text={p} />
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                      {sec.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0ea5e9]" />
                          <span dangerouslySetInnerHTML={{ __html: b }} />
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <aside className="rounded-2xl border-l-4 border-[#10b981] bg-emerald-50/70 p-4 text-sm text-slate-800">
                      <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1 leading-relaxed">{sec.callout.text}</p>
                    </aside>
                  )}

                  {sec.table && <DataTable table={sec.table} />}

                  {/* Contextual Amazon Recommendation Card mid-article on Informational pages */}
                  {article.type === "informational" && idx === 1 && fallbackAmazon[0] && (
                    <div className="my-7">
                      <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                        Hardware Recomendado para este Escenario
                      </p>
                      <AmazonProductCard product={fallbackAmazon[0]} />
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Buyer's Guide Block */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="mt-10 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4"
            >
              <span className="eyebrow">Criterios de Compra Técnicos</span>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {article.buyersGuide.heading}
              </h2>
              {article.buyersGuide.paragraphs.map((p, i) => (
                <RichParagraph key={i} text={p} />
              ))}
            </section>
          )}

          {/* Calculator CTA Strip inside every article */}
          <div className="mt-10 rounded-2xl border border-sky-200 bg-gradient-to-r from-[#07111d] to-[#112642] p-6 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                Herramienta Gratuita · CuantoGraba Studio
              </p>
              <p className="mt-1 font-display text-lg font-extrabold">
                ¿Cuántos días grabará tu tarjeta microSD o disco duro NVR?
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Ajusta resolución, cámaras, H.265 y modo 24/7 para obtener el cálculo exacto.
              </p>
            </div>
            <Link href="/calculadora/" className="btn btn-cyan text-sm shrink-0">
              Abrir Calculadora →
            </Link>
          </div>

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Preguntas frecuentes
              </h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((f, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-sky-300"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-slate-900">
                      <span>{f.question}</span>
                      <span className="font-mono text-lg text-[#0ea5e9] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Trust Box */}
          <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                Cómo investigamos y verificamos en {SITE_DOMAIN}
              </p>
              <Link
                href="/carlos-eden-lingan-borja/"
                className="text-xs font-semibold text-slate-700 underline hover:text-slate-950"
              >
                Dirección Editorial: {LEGAL_OWNER.publicName}
              </Link>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Cada guía técnica y comparativa de {SITE_DOMAIN} contrasta hojas de especificaciones
              oficiales de sensores, bitrates reales, compatibilidad ONVIF/RTSP, resistencia TBW en
              tarjetas Endurance y tecnología CMR en discos 24/7.{" "}
              <Link href="/sobre-nosotros/" className="font-semibold text-[#0284c7] underline">
                Conoce nuestra metodología completa
              </Link>
              .
            </p>
          </section>

          {/* Dynamically Filtered Published Related Articles (0 links to vault noindex) */}
          {related.length > 0 && (
            <section className="mt-12 border-t border-slate-200 pt-10">
              <span className="eyebrow">Sigue Explorando este Cluster</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                Guías y comparativas relacionadas
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/${r.slug}/`}
                    className="tech-card spot block p-5"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase">
                      <span
                        className={
                          r.type === "transactional"
                            ? "font-bold text-amber-700"
                            : "font-bold text-emerald-700"
                        }
                      >
                        {r.type === "transactional" && r.transactionalSubtype
                          ? SUBTYPE_LABELS[r.transactionalSubtype]
                          : "Guía Técnica"}
                      </span>
                      <span className="text-slate-400">{r.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-extrabold text-slate-900">
                      {r.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                      {r.metaDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-800 bg-[#07111d] p-5 text-white">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              ⏱️ Simulador Exacto
            </p>
            <h2 className="mt-1.5 font-display text-lg font-extrabold">
              Calcula tus días de vídeo
            </h2>
            <p className="mt-1.5 text-xs text-slate-300">
              Comprueba en segundos cuántas horas caben en 64 GB, 128 GB, 256 GB o en un disco NVR
              de 2 TB a 16 TB.
            </p>
            <Link href="/calculadora/" className="btn btn-cyan mt-4 w-full text-xs">
              Ir a la Calculadora
            </Link>
          </div>

          {fallbackAmazon.slice(0, 2).map((item) => (
            <AmazonProductCard key={item.id} product={item} compact />
          ))}
        </aside>
      </div>
    </div>
  );
}
