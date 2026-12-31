import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add public routes as their real portfolio content is migrated and noindex is removed.
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/projects/aidan` },
    { url: `${siteUrl}/projects/confloe` },
  ];
}
