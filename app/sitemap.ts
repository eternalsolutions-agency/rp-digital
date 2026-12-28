import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
 const pages = ["/", "/chi-sono", "/servizi", "/chatgpt-ads", "/portfolio", "/portfolio/clienti", "/partner", "/contatti", "/privacy-policy", "/cookie-policy"];
 return pages.map(path => ({ url: SITE_URL + path, lastModified: new Date(path === "/cookie-policy" ? "2026-12-22" : "2026-12-28") }));
}
