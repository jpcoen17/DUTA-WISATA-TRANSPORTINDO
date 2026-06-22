import { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { SITE_CONFIG } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/tentang",
    "/layanan",
    "/paket",
    "/galeri",
    "/kontak",
  ].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const packageRoutes = packages.map((pkg) => ({
    url: `${SITE_CONFIG.url}/paket/${pkg.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...packageRoutes];
}
