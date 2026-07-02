import type { MetadataRoute } from "next";
import { company } from "@/lib/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/sobre", "/contato", "/privacidade", "/termos"];
  const now = new Date();
  return routes.map((r) => ({
    url: `${company.siteUrl}${r}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
