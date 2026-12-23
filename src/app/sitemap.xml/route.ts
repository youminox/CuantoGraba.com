import { GET as getSitemapIndex } from "@/app/sitemap-index.xml/route";

export const revalidate = 86400;

export function GET() {
  return getSitemapIndex();
}
