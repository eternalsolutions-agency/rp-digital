import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SeoBreadcrumb from "@/components/SeoBreadcrumb";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatGPTAdsContent from "@/components/ChatGPTAdsContent";
import { isAdsOfferActive } from "@/lib/ads-offer";

// Compute the offer state on every request rather than preserving expired terms in static HTML.
export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMetadata("ChatGPT Ads – Pubblicità su ChatGPT per aziende", "Scopri la consulenza e la gestione indipendente delle campagne ChatGPT Ads di RP Digital per aziende.", "/chatgpt-ads");
export default function ChatGPTAdsPage(){return <><SeoBreadcrumb name="ChatGPT Ads" path="/chatgpt-ads"/><Header/><ChatGPTAdsContent initialOfferActive={isAdsOfferActive()}/><Footer/></>;}

