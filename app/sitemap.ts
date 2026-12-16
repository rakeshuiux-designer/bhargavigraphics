import { products } from "@/lib/products";
import { SITE } from "@/lib/config";

export default function sitemap() {
  const now = new Date();
  return ["", "/request-a-quote", ...products.map((p) => `/${p.slug}`)].map((path) => ({
    url: `${SITE.url}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/request-a-quote" ? 0.9 : 0.8,
  }));
}
