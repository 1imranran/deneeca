import type { MetadataRoute } from "next";
import { districts } from "@/data/districts";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/ariza-kodlari/eca-proteus-premix-hata-kodlari",
  ].map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: absoluteUrl(service.href),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const districtRoutes = districts.map((district) => ({
    url: absoluteUrl(`/hizmet-bolgeleri/${district.slug}`),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes, ...districtRoutes];
}
