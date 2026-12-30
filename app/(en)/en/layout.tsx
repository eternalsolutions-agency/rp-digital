import type { Metadata } from "next";
import SiteDocument from "@/components/SiteDocument";
import { rootMetadata } from "@/lib/localized-seo";
export const metadata:Metadata=rootMetadata("en");
export default function RootLayout({children}:{children:React.ReactNode}){return <SiteDocument language="en">{children}</SiteDocument>;}
