import type { Metadata } from "next";
import { routeKey, alternatesFor } from "./i18n";

export const SITE_URL = "https://rpdigital.it";
export const SITE_NAME = "RP Digital";
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const PERSON_ID = `${SITE_URL}/chi-sono#riccardo-pellegrino`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const socialImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "RP Digital — Siti web, app, AI e digital marketing" };

export function pageMetadata(title: string, description: string, path: string, type: "website" | "profile" = "website"): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;
  return {
    title, description, alternates: { canonical: path, ...(routeKey(path)?{languages:alternatesFor(routeKey(path)!)}:{}) },
    openGraph: { type, locale: "it_IT", url: `${SITE_URL}${path}`, siteName: SITE_NAME, title: socialTitle, description, images: [socialImage] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [socialImage] },
  };
}

export const homeMetadata = pageMetadata(
  "Siti web, app, AI e digital marketing",
  "RP Digital di Riccardo Pellegrino: sviluppo siti web, e-commerce e app, intelligenza artificiale, automazioni, SEO e marketing digitale per aziende e professionisti.",
  "/",
);

export const services = ["Siti web ed e-commerce", "Social media management", "Intelligenza artificiale e automazioni", "Applicazioni mobile e web app", "SEO", "Advertising digitale"];
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL, inLanguage: ["it","en","es"], publisher: { "@id": BUSINESS_ID } },
    { "@type": "Organization", "@id": BUSINESS_ID, name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.png` }, description: homeMetadata.description, email: "info@rpdigital.it", telephone: "+393775994493", founder: { "@id": PERSON_ID }, sameAs: ["https://www.instagram.com/rpdigital.riccardo/", "https://www.facebook.com/profile.php?id=61597571311081"], areaServed: { "@type": "Country", name: "Italia" }, hasOfferCatalog: { "@type": "OfferCatalog", name: "Servizi digitali", itemListElement: services.map(name => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, provider: { "@id": BUSINESS_ID }, url: `${SITE_URL}/servizi` } })) } },
    { "@type": "Person", "@id": PERSON_ID, name: "Riccardo Pellegrino", url: `${SITE_URL}/chi-sono`, image: `${SITE_URL}/images/restyling/riccardo.webp`, jobTitle: "Consulente digitale, sviluppatore web e autore", worksFor: { "@id": BUSINESS_ID }, sameAs: ["https://www.linkedin.com/in/riccardopellegrino/"], knowsAbout: ["Sviluppo web", "Digital marketing", "Intelligenza artificiale", "Automazione", "SEO", "Applicazioni web" ] },
  ],
};

export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function breadcrumb(name: string, path: string, parent?: { name: string; path: string }) {
  const crumbs = [{name: "Home", path: "/"}, ...(parent ? [parent] : []), {name, path}];
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((crumb, i) => ({"@type": "ListItem", position: i + 1, name: crumb.name, item: `${SITE_URL}${crumb.path}`})) };
}
