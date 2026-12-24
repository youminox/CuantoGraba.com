import type { MetadataRoute } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const published = getPublishedArticleIndex();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/calculadora/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/guias/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "daily", priority: 0.85 },
    { url: `${SITE_URL}/buscador/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/sobre-nosotros/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/aviso-de-afiliados/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/politica-de-privacidad/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/terminos-y-condiciones/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/aviso-legal/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.4 },
  ];

  const clusterRoutes: MetadataRoute.Sitemap = CLUSTERS.map((c) => {
    const latest = published
      .filter((a) => a.cluster === c.id)
      .reduce((acc, a) => (a.releaseAt > acc ? a.releaseAt : acc), LAUNCH_DATE_ISO);
    return {
      url: `${SITE_URL}/guias/${c.id}/`,
      lastModified: latest,
      changeFrequency: "daily",
      priority: 0.85,
    };
  });

  const articleRoutes: MetadataRoute.Sitemap = published.map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: a.releaseAt,
    changeFrequency: "weekly",
    priority: a.type === "transactional" ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...clusterRoutes, ...articleRoutes];
}
