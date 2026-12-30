"use client";
import Link from "@/components/LocaleLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";

const copy = {
  it: { title: "Questa pagina non è qui.", text: "Il collegamento potrebbe essere cambiato. Torna alla homepage oppure esplora i miei progetti.", home: "Torna alla homepage", portfolio: "Esplora il portfolio" },
  en: { title: "This page isn't here.", text: "The link may have changed. Return to the homepage or explore my work.", home: "Back to homepage", portfolio: "Explore the portfolio" },
  es: { title: "Esta página no está aquí.", text: "Es posible que el enlace haya cambiado. Vuelve al inicio o explora mis proyectos.", home: "Volver al inicio", portfolio: "Explorar el portfolio" },
};

export default function NotFound() {
  const { language } = useLanguage();
  const t = copy[language];
  return <><Header/><main id="main-content" tabIndex={-1} className="section error-page">
    <div className="shell">
      <div className="error-code" aria-hidden="true">404</div>
      <div className="page-heading"><h1>{t.title}</h1><p>{t.text}</p></div>
      <div className="error-actions"><Link href="/" className="button primary">{t.home}</Link><Link href="/portfolio" className="button outline">{t.portfolio}</Link></div>
    </div>
  </main><Footer/></>;
}
