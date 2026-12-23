import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function escapeXml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildUrlSet(entries: Array<{ loc: string; lastmod: string; priority: string }>) {
  const rows = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>
`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\.xml$/i, "");
  const published = getPublishedArticleIndex();

  let entries: Array<{ loc: string; lastmod: string; priority: string }> = [];

  if (cleanId === "core") {
    entries = [
      { loc: `${SITE_URL}/`, lastmod: LAUNCH_DATE_ISO, priority: "1.0" },
      { loc: `${SITE_URL}/calculadora/`, lastmod: LAUNCH_DATE_ISO, priority: "0.95" },
      { loc: `${SITE_URL}/guias/`, lastmod: LAUNCH_DATE_ISO, priority: "0.85" },
      { loc: `${SITE_URL}/buscador/`, lastmod: LAUNCH_DATE_ISO, priority: "0.7" },
      { loc: `${SITE_URL}/sobre-nosotros/`, lastmod: LAUNCH_DATE_ISO, priority: "0.5" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, priority: "0.6" },
      { loc: `${SITE_URL}/aviso-de-afiliados/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { loc: `${SITE_URL}/politica-de-privacidad/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { loc: `${SITE_URL}/terminos-y-condiciones/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { loc: `${SITE_URL}/aviso-legal/`, lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      ...CLUSTERS.map((c) => {
        const latest = published
          .filter((a) => a.cluster === c.id)
          .reduce((acc, a) => (a.releaseAt > acc ? a.releaseAt : acc), LAUNCH_DATE_ISO);
        return {
          loc: `${SITE_URL}/guias/${c.id}/`,
          lastmod: latest,
          priority: "0.85",
        };
      }),
    ];
  } else if (cleanId === "transaccionales") {
    entries = published
      .filter((a) => a.type === "transactional")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt,
        priority: a.requiresImage ? "0.9" : "0.8",
      }));
  } else if (cleanId === "informativos") {
    entries = published
      .filter((a) => a.type === "informational")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt,
        priority: "0.75",
      }));
  } else {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(buildUrlSet(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
