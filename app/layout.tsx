import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./restyling.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import RestyleEffects from "@/components/RestyleEffects";
import RiaChat from "@/components/RiaChat";
import { SITE_URL, homeMetadata, siteGraph, jsonLd } from "@/lib/seo";
const geistSans=Geist({variable:"--font-geist-sans",subsets:["latin"]}); const geistMono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
export const metadata:Metadata={metadataBase:new URL(SITE_URL),...homeMetadata,title:{default:"RP Digital | Siti web, app, AI e digital marketing",template:"%s | RP Digital"},openGraph:{...homeMetadata.openGraph,title:"RP Digital | Siti web, app, AI e digital marketing"},twitter:{...homeMetadata.twitter,title:"RP Digital | Siti web, app, AI e digital marketing"},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="it" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}><head><meta name="facebook-domain-verification" content="dt1qdlgi8z4ochom7lwz0sxi5i9a7o" /></head><body className="min-h-full flex flex-col"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(siteGraph)}}/><LanguageProvider><div className="rp-design">{children}</div><RestyleEffects/><RiaChat/></LanguageProvider></body></html>}
