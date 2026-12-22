import type { Metadata } from "next";
export const metadata: Metadata = { title: "Portfolio | Siti Web e Progetti Digitali", description: "Scopri siti web, e-commerce e applicazioni realizzati da RP Digital, con attenzione a design, prestazioni ed esperienza utente.", alternates: { canonical: "/portfolio" }, openGraph: { images: [{ url: "/images/logo.png", alt: "RP Digital" }], type: "website", siteName: "RP Digital", locale: "it_IT", title: "Portfolio | Siti Web e Progetti Digitali", description: "Scopri siti web, e-commerce e applicazioni realizzati da RP Digital, con attenzione a design, prestazioni ed esperienza utente.", url: "https://rpdigital.it/portfolio" } };
import Header from "@/components/Header";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main className="pt-20 bg-[#080808]">
        <section aria-label="RP Digital World — Portfolio immersivo" className="relative bg-[#101114]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm text-zinc-300">
            <span className="font-semibold tracking-wide text-white">RP DIGITAL WORLD</span>
            <div className="flex flex-wrap gap-3">
              <a href="#portfolio" className="rounded-full border border-white/20 px-4 py-2 hover:border-red-500 hover:text-white">Portfolio tradizionale ↓</a>
              <a href="https://rp-digital-world.onrender.com" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 hover:border-red-500 hover:text-white">Apri a schermo intero ↗</a>
            </div>
          </div>
          <iframe
            src="https://rp-digital-world.onrender.com"
            title="RP Digital World — Centro commerciale virtuale"
            className="block w-full border-0 bg-[#101114]"
            style={{ height: "max(540px, calc(100dvh - 144px))" }}
            allow="fullscreen; autoplay"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </section>
        <div className="[&>#portfolio]:scroll-mt-20"><Portfolio /></div>
      </main>
      <Footer />
    </>
  );
}


