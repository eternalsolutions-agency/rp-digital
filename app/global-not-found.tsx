import type { Metadata } from "next";
import SiteDocument from "@/components/SiteDocument";
import NotFoundContent from "@/components/NotFoundContent";
export const metadata:Metadata={metadataBase:new URL("https://rpdigital.it"),title:"404 — RP Digital",description:"Questa pagina non è qui. | This page isn't here. | Esta página no está aquí.",robots:{index:false,follow:true},icons:{icon:'/favicon.ico',apple:'/apple-icon.png'}};
export default function GlobalNotFound(){return <SiteDocument language="it" errorPage><NotFoundContent/></SiteDocument>}
