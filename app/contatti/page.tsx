import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata("Contatti – Richiedi una consulenza", "Contatta Riccardo Pellegrino di RP Digital per il tuo sito, app o progetto digitale, oppure prenota una consulenza.", "/contatti");
import SeoBreadcrumb from "@/components/SeoBreadcrumb";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
export default function ContattiPage(){return <><SeoBreadcrumb name="Contatti" path="/contatti"/><Header/><main id="main-content" tabIndex={-1}><Contact/></main><Footer/></>}
