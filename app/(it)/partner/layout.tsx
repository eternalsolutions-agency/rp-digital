import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo"; export const metadata: Metadata = pageMetadata("Partner e collaborazioni", "Scopri AppStream, Progetto Libri Liberi e le collaborazioni professionali di RP Digital.", "/partner"); export default function PartnerLayout({children}:{children:React.ReactNode}){return children;}
