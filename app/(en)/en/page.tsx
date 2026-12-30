import type { Metadata } from "next";
import LocalizedPage from "@/components/LocalizedPage";
import { localizedMetadata } from "@/lib/localized-seo";
import "@/app/home-motion.css";
export const metadata:Metadata=localizedMetadata("en","home");
export default function Page(){return <LocalizedPage language="en" page="home"/>;}
