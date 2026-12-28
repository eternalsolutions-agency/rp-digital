import type { Metadata } from "next";
export const metadata: Metadata = { title: "Portfolio | Siti Web e Progetti Digitali", description: "Scopri siti web, e-commerce e applicazioni realizzati da RP Digital, con attenzione a design, prestazioni ed esperienza utente.", alternates: { canonical: "/portfolio" }, openGraph: { images: [{ url: "/images/logo.png", alt: "RP Digital" }], type: "website", siteName: "RP Digital", locale: "it_IT", title: "Portfolio | Siti Web e Progetti Digitali", description: "Scopri siti web, e-commerce e applicazioni realizzati da RP Digital, con attenzione a design, prestazioni ed esperienza utente.", url: "https://rpdigital.it/portfolio" } };
import Header from "@/components/Header";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
export default function PortfolioPage(){return <><Header/><main><Portfolio/></main><Footer/></>}
