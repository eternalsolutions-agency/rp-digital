import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import "@/app/restyling.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import RestyleEffects from "@/components/RestyleEffects";
import RiaChat from "@/components/RiaChat";
import { siteGraph, jsonLd } from "@/lib/seo";
import type { Language } from "@/lib/i18n";
const geistSans=Geist({variable:"--font-geist-sans",subsets:["latin"]});
const geistMono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
export default function SiteDocument({children,language,errorPage=false}:{children:React.ReactNode;language:Language;errorPage?:boolean}){
 return <html lang={language} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}><head><meta name="facebook-domain-verification" content="dt1qdlgi8z4ochom7lwz0sxi5i9a7o" /></head><body className="min-h-full flex flex-col"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(siteGraph)}}/><LanguageProvider language={language} errorPage={errorPage}><div className="rp-design">{children}</div><RestyleEffects/><RiaChat/></LanguageProvider></body></html>;
}
