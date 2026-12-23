import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView, { CARDS_PER_PAGE } from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = CLUSTERS.find((c) => c.id === clusterId);
  if (!cluster) return { title: "Categoría no encontrada" };

  const canonical = `${SITE_URL}/guias/${cluster.id}/`;
  return {
    title: { absolute: `${cluster.name} — Guías y Comparativas | ${SITE_DOMAIN}` },
    description: cluster.description,
    alternates: { canonical },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = CLUSTERS.find((c) => c.id === clusterId);
  if (!cluster) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / CARDS_PER_PAGE));

  return (
    <ClusterHubView
      cluster={cluster}
      articles={articles}
      currentPage={1}
      totalPages={totalPages}
    />
  );
}
