import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  getAllRenderableSlugs,
  getArticleBySlug,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  return getAllRenderableSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Artículo no encontrado" };

  const published = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  return {
    title: { absolute: `${article.title} | ${SITE_DOMAIN}` },
    description: article.metaDescription,
    alternates: { canonical: canonicalUrl },
    robots: published ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      locale: "es_ES",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      siteName: SITE_DOMAIN,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: article.image ? [{ url: `${SITE_URL}${article.image}` }] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedPublishedArticles(article, 6);
  const cluster = getClusterById(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Guías", item: `${SITE_URL}/guias/` },
        {
          "@type": "ListItem",
          position: 3,
          name: cluster.shortName,
          item: `${SITE_URL}/guias/${cluster.id}/`,
        },
        { "@type": "ListItem", position: 4, name: article.title, item: canonicalUrl },
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      mainEntityOfPage: canonicalUrl,
      image: article.image ? `${SITE_URL}${article.image}` : undefined,
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.fullName,
        alternateName: LEGAL_OWNER.publicName,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (article.type === "transactional" && article.products && article.products.length > 0) {
    graph.push({
      "@type": "ItemList",
      name: article.title,
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
        }}
      />
      <ArticleLayout article={article} related={related} />
    </>
  );
}
