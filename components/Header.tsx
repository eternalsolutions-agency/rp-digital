"use client";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState,useEffect} from "react";
import {Menu,X} from "lucide-react";
import {useLanguage,Language} from "./LanguageProvider";
const labels = {
  it: { about: "Chi sono", services: "Servizi", portfolio: "Portfolio", partner: "Partner", contact: "Contatti", write: "Scrivimi", menu: "Apri menu" },
  en: { about: "About", services: "Services", portfolio: "Portfolio", partner: "Partners", contact: "Contact", write: "Contact me", menu: "Open menu" },
  es: { about: "Sobre mí", services: "Servicios", portfolio: "Portfolio", partner: "Partners", contact: "Contacto", write: "Contáctame", menu: "Abrir menú" },
};
export default function Header(){
 const {language,setLanguage}=useLanguage();const t=labels[language];const pathname=usePathname();const [mobileOpen,setMobileOpen]=useState(false);
 const links=[{name:"Home",href:"/"},{name:t.about,href:"/chi-sono"},{name:t.services,href:"/servizi"},{name:t.portfolio,href:"/portfolio"},{name:t.partner,href:"/partner"},{name:t.contact,href:"/contatti"}];
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setMobileOpen(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
 return <><a className="skip-link" href="#main-content">{language==="it"?"Salta al contenuto":language==="en"?"Skip to content":"Saltar al contenido"}</a><header className="site-nav"><div className="shell nav-inner"><Link href="/" className="logo" aria-label="RP Digital - Home"><Image src="/images/logo.png" width={1536} height={1024} alt="RP Digital" sizes="128px" priority/></Link>
 <nav id="rp-navigation" aria-label={t.menu} className={mobileOpen?"open":""}>{links.map(link=><Link key={link.href} href={link.href} onClick={()=>setMobileOpen(false)} aria-current={(pathname===link.href||(link.href==="/portfolio"&&pathname.startsWith("/portfolio/")))?"page":undefined}>{link.name}</Link>)}
 <div className="language-switch" aria-label="Language">{(["it","en","es"] as Language[]).map(lang=><button type="button" className="language-choice" key={lang} lang={lang} onClick={()=>setLanguage(lang)} aria-pressed={language===lang}>{lang.toUpperCase()}</button>)}</div></nav>
 <Link className="nav-cta" href="/contatti">{t.write}</Link><button type="button" className="menu" onClick={()=>setMobileOpen(v=>!v)} aria-expanded={mobileOpen} aria-controls="rp-navigation" aria-label={t.menu}>{mobileOpen?<X size={25}/>:<Menu size={25}/>}</button></div></header></>
}
