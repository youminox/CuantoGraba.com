import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView, { CARDS_PER_PAGE } from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = CLUSTERS.find((c) => c.id === clusterId);
  const num = Number(page);
  if (!cluster || !Number.isInteger(num) || num < 2) return { title: "Página no encontrada" };

  const canonical = `${SITE_URL}/guias/${cluster.id}/pagina/${num}/`;
  return {
    title: { absolute: `${cluster.name} (Página ${num}) | ${SITE_DOMAIN}` },
    description: `${cluster.description} Página ${num}.`,
    alternates: { canonical },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page } = await params;
  const cluster = CLUSTERS.find((c) => c.id === clusterId);
  const num = Number(page);
  if (!cluster || !Number.isInteger(num) || num < 2) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / CARDS_PER_PAGE));
  if (num > totalPages) notFound();

  return (
    <ClusterHubView
      cluster={cluster}
      articles={articles}
      currentPage={num}
      totalPages={totalPages}
    />
  );
}
