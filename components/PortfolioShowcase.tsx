"use client";
import Image from "next/image";
import Link from "next/link";
import {useLanguage} from "./LanguageProvider";
import {portfolio} from "@/data/portfolio";
const copy={
 it:{title:"Alcuni dei miei lavori",intro:"Una selezione di siti web e applicazioni sviluppate per aziende e professionisti con particolare attenzione a design, prestazioni ed esperienza utente.",world:"Entra nel centro",traditional:"Portfolio tradizionale",explore:"Scopri i progetti",concept:"Visual di concept"},
 en:{title:"Some of my work",intro:"A selection of websites and applications developed for companies and professionals, with a strong focus on design, performance and user experience.",world:"Enter the mall",traditional:"Traditional portfolio",explore:"Explore projects",concept:"Concept visual"},
 es:{title:"Algunos de mis trabajos",intro:"Una selección de sitios web y aplicaciones desarrolladas para empresas y profesionales, con especial atención al diseño, rendimiento y experiencia de usuario.",world:"Entra al centro",traditional:"Portfolio tradicional",explore:"Ver proyectos",concept:"Imagen conceptual"}
};
export default function PortfolioShowcase(){const {language}=useLanguage();const t=copy[language];return <section className="portfolio-showcase section"><div className="shell"><div className="split-heading reveal"><div><div className="eyebrow"><span className="line"/>Portfolio</div><h2>{t.title}</h2></div><p>{t.intro}</p></div><div className="ways">
 <Link className="way mall-way reveal" href="/portfolio?view=world"><div className="way-art mall-art"/><div className="way-copy"><h3>RP Digital World</h3><span className="way-button">{t.world}<span aria-hidden="true">↗</span></span></div><small className="concept-label">{t.concept}</small></Link>
 <Link className="way list-way reveal" href="/portfolio?view=clients"><div className="way-art logo-wall">{portfolio.filter(p=>[10,8,7,9].includes(p.id)).map(p=><div key={p.id}><Image src={p.image} alt={p.title} width={280} height={100} sizes="(max-width:720px) 40vw,22vw"/></div>)}</div><div className="way-copy"><h3>{t.traditional}</h3><span className="way-button">{t.explore}<span aria-hidden="true">↗</span></span></div></Link></div></div></section>}
