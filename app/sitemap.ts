import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { locales, pageKeys, routeMap, alternatesFor } from "@/lib/i18n";
export default function sitemap():MetadataRoute.Sitemap {
 const translated=pageKeys.flatMap(key=>locales.map(language=>({url:SITE_URL+routeMap[key][language],lastModified:new Date('2026-12-30'),alternates:{languages:Object.fromEntries(Object.entries(alternatesFor(key)).map(([lang,path])=>[lang,SITE_URL+path]))}})));
 return [...translated,{url:SITE_URL+'/privacy-policy',lastModified:new Date('2026-12-28')},{url:SITE_URL+'/cookie-policy',lastModified:new Date('2026-12-30')}];
}
