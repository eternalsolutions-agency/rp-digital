import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GuideLanding } from "@/components/GuideDownload";
import SeoBreadcrumb from "@/components/SeoBreadcrumb";
export const metadata:Metadata=pageMetadata("Guida gratuita: come creare Reel efficaci per la tua attività","Scarica la guida gratuita di 11 pagine di RP Digital: impara a progettare, registrare, montare e pubblicare Reel efficaci con il tuo smartphone.","/guida-reel");
export default function Page(){return <><SeoBreadcrumb name="Guida Reel gratuita" path="/guida-reel"/><Header/><main id="main-content" tabIndex={-1}><GuideLanding/></main><Footer/></>;}
