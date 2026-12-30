import type { Metadata } from "next";
import { pageMetadata, SITE_URL, BUSINESS_ID, jsonLd } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Portfolio from "@/components/Portfolio";
import SeoBreadcrumb from "@/components/SeoBreadcrumb";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = pageMetadata("Portfolio clienti – Siti web e applicazioni", "Scopri i siti web, gli e-commerce e le applicazioni realizzati da RP Digital: descrizioni dei progetti, tecnologie e collegamenti ai siti dei clienti.", "/portfolio/clienti");

const projects = { "@context": "https://schema.org", "@type": "ItemList", name: "Portfolio clienti RP Digital", itemListElement: portfolio.map((p, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "CreativeWork", name: p.title, description: p.description, image: `${SITE_URL}${p.image}`, creator: { "@id": BUSINESS_ID }, ...(p.publishing ? {} : {url:p.url}) } })) };

export default function ClientsPage(){return <><SeoBreadcrumb name="Portfolio clienti" path="/portfolio/clienti" parent={{name:"Portfolio",path:"/portfolio"}}/><Header/><main id="main-content" tabIndex={-1}><Portfolio initialView="clients"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(projects)}}/></main><Footer/></>}
