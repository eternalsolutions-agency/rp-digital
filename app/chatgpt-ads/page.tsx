import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatGPTAdsContent from "@/components/ChatGPTAdsContent";
import { isAdsOfferActive } from "@/lib/ads-offer";

// Compute the offer state on every request rather than preserving expired terms in static HTML.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
 title: "ChatGPT Ads | Pubblicità su ChatGPT per aziende",
 description: "Scopri la gestione ChatGPT Ads di RP Digital: campagne pubblicitarie e consulenza per le aziende.",
 alternates: { canonical: "/chatgpt-ads" },
 openGraph: { images: [{ url: "/images/logo.png", alt: "RP Digital" }], type: "website", siteName: "RP Digital", locale: "it_IT", title: "ChatGPT Ads | RP Digital", description: "Porta il tuo brand nelle conversazioni che contano.", url: "https://rpdigital.it/chatgpt-ads" }
};
export default function ChatGPTAdsPage(){return <><Header/><ChatGPTAdsContent initialOfferActive={isAdsOfferActive()}/><Footer/></>;}

