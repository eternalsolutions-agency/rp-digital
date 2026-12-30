import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import Footer from "@/components/Footer";
import HomeEffects from "@/components/HomeEffects";
import "../home-motion.css";

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href="/images/restyling/hero.webp" fetchPriority="high"/>
      <Header />
      <main id="main-content" tabIndex={-1} className="home-page">
        <Hero />
        <Process />
        <PortfolioShowcase />
        <HomeEffects />
      </main>
      <Footer />
    </>
  );
}
