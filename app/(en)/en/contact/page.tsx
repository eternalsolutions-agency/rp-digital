import type { Metadata } from "next";
import LocalizedPage from "@/components/LocalizedPage";
import { localizedMetadata } from "@/lib/localized-seo";
export const metadata:Metadata=localizedMetadata("en","contact");
export default function Page(){return <LocalizedPage language="en" page="contact"/>;}
