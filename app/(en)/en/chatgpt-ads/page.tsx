import type { Metadata } from "next";
import LocalizedPage from "@/components/LocalizedPage";
import { localizedMetadata } from "@/lib/localized-seo";
export const dynamic = "force-dynamic";
export const metadata:Metadata=localizedMetadata("en","ads");
export default function Page(){return <LocalizedPage language="en" page="ads"/>;}
