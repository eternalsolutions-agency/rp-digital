import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata("Portfolio – RP Digital World", "Visita il centro commerciale virtuale di RP Digital ed esplora siti web, e-commerce e applicazioni realizzati per aziende e professionisti.", "/portfolio");
import SeoBreadcrumb from "@/components/SeoBreadcrumb";
import Header from "@/components/Header";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
export default function PortfolioPage(){return <><SeoBreadcrumb name="Portfolio" path="/portfolio"/><Header/><main id="main-content" tabIndex={-1}><Portfolio/></main><Footer/></>}
