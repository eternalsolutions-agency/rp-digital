import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap {
 const base="https://rpdigital.it";
 const pages=[["/",1],["/chi-sono",.8],["/servizi",.9],["/chatgpt-ads",.85],["/portfolio",.9],["/partner",.7],["/contatti",.8],["/privacy-policy",.3],["/cookie-policy",.3]] as const;
 return pages.map(([path,priority])=>({url:base+path,lastModified:path.endsWith("-policy")?new Date("2026-12-22"):new Date("2026-12-28"),changeFrequency:"monthly",priority}));
}
