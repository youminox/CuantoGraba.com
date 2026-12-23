import type { Metadata } from "next";
import SearchClient from "@/components/SearchClient";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: { absolute: `Buscador de Guías, Cámaras y Almacenamiento | ${SITE_DOMAIN}` },
  description:
    "Busca análisis de cámaras de seguridad, comparativas de modelos Amazon, discos duros WD Purple / SkyHawk, tarjetas microSD High Endurance y tutoriales técnicos.",
  alternates: { canonical: `${SITE_URL}/buscador/` },
  robots: { index: true, follow: true },
};

export default function BuscadorPage() {
  const published = getPublishedArticleIndex();

  return (
    <div className="pb-20">
      <header className="cg-stage border-b border-slate-800 py-12">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            Buscador de Guías y Modelos
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Filtra por modelo exacto, marca, categoría o tipo de contenido entre todos los análisis
            publicados en {SITE_DOMAIN}.
          </p>
        </div>
      </header>

      <div className="wrap mt-10">
        <SearchClient items={published} />
      </div>
    </div>
  );
}
