import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import Footer from "@/components/Footer";
import HomeEffects from "@/components/HomeEffects";
import "./home-motion.css";

export default function Home() {
  return (
    <>
      <Header />
      <main className="home-page">
        <Hero />
        <Process />
        <PortfolioShowcase />
        <HomeEffects />
      </main>
      <Footer />
    </>
  );
}
