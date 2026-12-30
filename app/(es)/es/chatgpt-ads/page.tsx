import type { Metadata } from "next";
import LocalizedPage from "@/components/LocalizedPage";
import { localizedMetadata } from "@/lib/localized-seo";
export const dynamic = "force-dynamic";
export const metadata:Metadata=localizedMetadata("es","ads");
export default function Page(){return <LocalizedPage language="es" page="ads"/>;}
