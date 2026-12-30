import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata("Servizi digitali: web, app, AI, SEO e marketing", "Siti web, e-commerce, app, chatbot, automazioni AI, SEO, social media e advertising per aziende e professionisti.", "/servizi");
import SeoBreadcrumb from "@/components/SeoBreadcrumb";
import Header from "@/components/Header";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
export default function ServiziPage(){return <><SeoBreadcrumb name="Servizi" path="/servizi"/><Header/><main id="main-content" tabIndex={-1}><Services/></main><Footer/></>}
