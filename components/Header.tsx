"use client";
import Image from "next/image";
import Link from "next/link";
import LocaleLink from "@/components/LocaleLink";
import { languageHref, localizeHref, routeKey, languageNames, locales } from "@/lib/i18n";
import {usePathname} from "next/navigation";
import {useState,useEffect} from "react";
import {Menu,X} from "lucide-react";
import {useLanguage} from "./LanguageProvider";
const labels = {
  it: { about: "Chi sono", services: "Servizi", portfolio: "Portfolio", partner: "Partner", contact: "Contatti", write: "Scrivimi", menu: "Apri menu" },
  en: { about: "About", services: "Services", portfolio: "Portfolio", partner: "Partners", contact: "Contact", write: "Contact me", menu: "Open menu" },
  es: { about: "Sobre mí", services: "Servicios", portfolio: "Portfolio", partner: "Partners", contact: "Contacto", write: "Contáctame", menu: "Abrir menú" },
};
export default function Header(){
 const {language}=useLanguage();const t=labels[language];const pathname=usePathname();const [mobileOpen,setMobileOpen]=useState(false);
 const links=[{name:"Home",href:"/"},{name:t.about,href:"/chi-sono"},{name:t.services,href:"/servizi"},{name:t.portfolio,href:"/portfolio"},{name:t.partner,href:"/partner"},{name:t.contact,href:"/contatti"}];
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setMobileOpen(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
 return <><a className="skip-link" href="#main-content">{language==="it"?"Salta al contenuto":language==="en"?"Skip to content":"Saltar al contenido"}</a><header className="site-nav"><div className="shell nav-inner"><LocaleLink href="/" className="logo" aria-label="RP Digital - Home"><Image src="/images/logo.png" width={1536} height={1024} alt="RP Digital" sizes="128px" priority/></LocaleLink>
 <nav id="rp-navigation" aria-label={t.menu} className={mobileOpen?"open":""}>{links.map(link=><LocaleLink key={link.href} href={link.href} onClick={()=>setMobileOpen(false)} aria-current={(pathname===localizeHref(link.href,language)||(link.href==="/portfolio"&&routeKey(pathname)==="clients"))?"page":undefined}>{link.name}</LocaleLink>)}
 <div className="language-switch" role="group" aria-label={language==="it"?"Lingua":language==="es"?"Idioma":"Language"}>{locales.map(lang=><Link className="language-choice" key={lang} href={languageHref(pathname,lang)} lang={lang} hrefLang={lang} aria-label={languageNames[lang]} aria-current={language===lang?"true":undefined} onClick={()=>setMobileOpen(false)}>{lang.toUpperCase()}</Link>)}</div></nav>
 <LocaleLink className="nav-cta" href="/contatti">{t.write}</LocaleLink><button type="button" className="menu" onClick={()=>setMobileOpen(v=>!v)} aria-expanded={mobileOpen} aria-controls="rp-navigation" aria-label={t.menu}>{mobileOpen?<X size={25}/>:<Menu size={25}/>}</button></div></header></>
}
