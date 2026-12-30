import type { Metadata } from "next";
import { pageMetadata, PERSON_ID, WEBSITE_ID, jsonLd } from "@/lib/seo";
import SeoBreadcrumb from "@/components/SeoBreadcrumb";
import Header from "@/components/Header";
import About from "@/components/About";
import AuthorBook from "@/components/AuthorBook";
import Footer from "@/components/Footer";

export const metadata: Metadata = pageMetadata("Riccardo Pellegrino – Consulente Digitale e Autore", "Scopri Riccardo Pellegrino, consulente digitale, sviluppatore web e autore di COESISTERE — Usare l’AI non significa saper usare l’AI.", "/chi-sono", "profile");

const bookStructuredData = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: "COESISTERE — Usare l’AI non significa saper usare l’AI.",
  image: "https://rpdigital.it/images/coesistere.jpg",
  isbn: "9798166086389",
  url: "https://www.amazon.it/dp/B0HQ2PX2FJ",
  inLanguage: "it",
  author: { "@id": PERSON_ID },
};

export default function ChiSonoPage() {
  return (
    <>
      <SeoBreadcrumb name="Chi sono" path="/chi-sono"/>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <About />
        <AuthorBook />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd({"@context":"https://schema.org","@graph":[{"@type":"ProfilePage","@id":"https://rpdigital.it/chi-sono#profile",url:"https://rpdigital.it/chi-sono",mainEntity:{"@id":PERSON_ID},isPartOf:{"@id":WEBSITE_ID}}, {...bookStructuredData,"@id":"https://rpdigital.it/chi-sono#coesistere"}]}) }}
        />
      </main>
      <Footer />
    </>
  );
}
