"use client";
import Image from "next/image";
import {useLanguage} from "./LanguageProvider";
const copy = {
  it: {
    label: "Autore",
    kicker: "Oltre il digitale",
    title: "COESISTERE",
    subtitle: "Usare l’AI non significa saper usare l’AI.",
    text: "Un libro sull’impatto reale dell’intelligenza artificiale sul lavoro, sulle competenze e sulle aziende. Non un manuale di prompt o un catalogo di strumenti, ma una riflessione concreta su automazione, marketing e cambiamento, senza perdere di vista ciò che continua a fare la differenza: esperienza, relazioni, responsabilità e giudizio umano.",
    author: "Riccardo Pellegrino",
    badge: "Disponibile su Amazon",
    cta: "Scopri il libro su Amazon",
  },
  en: {
    label: "Author",
    kicker: "Beyond digital",
    title: "COESISTERE",
    subtitle: "Using AI does not mean knowing how to use AI.",
    text: "A book about the real impact of artificial intelligence on work, skills and businesses. Not a prompt manual or a catalogue of tools, but a practical reflection on automation, marketing and change, while keeping sight of what still makes the difference: experience, relationships, responsibility and human judgement.",
    author: "Riccardo Pellegrino",
    badge: "Available on Amazon",
    cta: "Discover the book on Amazon",
  },
  es: {
    label: "Autor",
    kicker: "Más allá de lo digital",
    title: "COESISTERE",
    subtitle: "Usar la IA no significa saber usar la IA.",
    text: "Un libro sobre el impacto real de la inteligencia artificial en el trabajo, las competencias y las empresas. No es un manual de prompts ni un catálogo de herramientas, sino una reflexión concreta sobre automatización, marketing y cambio, sin perder de vista lo que sigue marcando la diferencia: experiencia, relaciones, responsabilidad y criterio humano.",
    author: "Riccardo Pellegrino",
    badge: "Disponible en Amazon",
    cta: "Descubre el libro en Amazon",
  },
};
export default function AuthorBook(){const {language}=useLanguage();const t=copy[language];return <section id="autore" className="book section"><div className="shell book-layout"><div className="reveal"><div className="eyebrow"><span className="line"/>{t.label}</div><p className="book-kicker">{t.kicker}</p><h2>{t.title}</h2><h3>{t.subtitle}</h3><p>{t.text}</p><p><strong>{t.author}</strong> · {t.badge}</p><a href="https://www.amazon.it/dp/B0HQ2PX2FJ" className="button dark" target="_blank" rel="noopener noreferrer">{t.cta} ↗</a></div><div className="book-art reveal"><Image src="/images/coesistere.jpg" alt={language==="it"?"Copertina del libro COESISTERE di Riccardo Pellegrino":language==="en"?"Cover of COESISTERE by Riccardo Pellegrino":"Portada de COESISTERE de Riccardo Pellegrino"} width={1024} height={1536} sizes="235px"/></div></div></section>}
