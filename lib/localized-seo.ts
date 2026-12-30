import type { Metadata } from "next";
import {SITE_URL,SITE_NAME,homeMetadata} from "./seo";
import {routeMap,alternatesFor, type Language,type PageKey} from "./i18n";

export const pageNames:Record<Language,Record<PageKey,string>>={
 it:{home:'Home',about:'Chi sono',services:'Servizi',portfolio:'Portfolio',clients:'Portfolio clienti',partners:'Partner',contact:'Contatti',ads:'ChatGPT Ads',guide:'Guida Reel gratuita'},
 en:{home:'Home',about:'About',services:'Services',portfolio:'Portfolio',clients:'Client portfolio',partners:'Partners',contact:'Contact',ads:'ChatGPT Ads',guide:'Free Reels guide'},
 es:{home:'Inicio',about:'Sobre mí',services:'Servicios',portfolio:'Portfolio',clients:'Portfolio de clientes',partners:'Socios',contact:'Contacto',ads:'ChatGPT Ads',guide:'Guía gratuita de Reels'},
};
const copy:Record<Exclude<Language,'it'>,Record<PageKey,[string,string]>>={
 en:{
  home:['Websites, apps, AI and digital marketing','RP Digital by Riccardo Pellegrino: websites, e-commerce, mobile and web apps, AI automation, SEO and digital marketing for businesses and professionals.'],
  about:['Riccardo Pellegrino – Digital consultant and author','Meet Riccardo Pellegrino, digital consultant, web developer and author of COESISTERE, a book about artificial intelligence.'],
  services:['Digital services: web, apps, AI, SEO and marketing','Explore websites, e-commerce, apps, chatbots, AI automation, SEO, social media and advertising services for businesses and professionals.'],
  portfolio:['Portfolio – RP Digital World','Explore RP Digital World, our virtual shopping mall showcasing websites, e-commerce and applications developed for businesses.'],
  clients:['Client portfolio – Websites and applications','Discover websites, e-commerce stores and mobile applications created by RP Digital, with project descriptions, technologies and client links.'],
  partners:['Partners and collaborations','Discover RP Digital’s professional collaborations with AppStream and Progetto Libri Liberi.'],
  contact:['Contact – Request a consultation','Contact Riccardo Pellegrino at RP Digital about your website, app or digital project, or book a consultation.'],
  guide:['Free guide: Create effective Reels for your business','Download the free 11-page guide (in Italian) by RP Digital. Learn to plan, film, edit and publish effective Reels with your smartphone.'],
  ads:['ChatGPT Ads – Advertising on ChatGPT for businesses','Explore RP Digital’s independent ChatGPT Ads consulting and campaign management for businesses.'],
 },
 es:{
  home:['Sitios web, apps, IA y marketing digital','RP Digital de Riccardo Pellegrino: desarrollo web, comercio electrónico, apps, automatización con IA, SEO y marketing digital para empresas y profesionales.'],
  about:['Riccardo Pellegrino – Consultor digital y autor','Conoce a Riccardo Pellegrino, consultor digital, desarrollador web y autor de COESISTERE, un libro sobre inteligencia artificial.'],
  services:['Servicios digitales: web, apps, IA, SEO y marketing','Sitios web, comercio electrónico, apps, chatbots, automatización con IA, SEO, redes sociales y publicidad para empresas y profesionales.'],
  portfolio:['Portfolio – RP Digital World','Explora RP Digital World, el centro comercial virtual de RP Digital, con sitios web, comercio electrónico y aplicaciones para empresas.'],
  clients:['Portfolio de clientes – Sitios web y aplicaciones','Descubre los sitios web, tiendas online y aplicaciones de RP Digital, con descripciones, tecnologías y enlaces a los proyectos.'],
  partners:['Socios y colaboraciones','Descubre las colaboraciones profesionales de RP Digital con AppStream y Progetto Libri Liberi.'],
  contact:['Contacto – Solicita una consulta','Contacta con Riccardo Pellegrino de RP Digital para hablar de tu sitio web, aplicación o proyecto digital, o reserva una consulta.'],
  guide:['Guía gratuita: crea Reels eficaces para tu negocio','Descarga la guía gratuita de 11 páginas (en italiano) de RP Digital. Aprende a planificar, grabar, editar y publicar Reels con tu teléfono.'],
  ads:['ChatGPT Ads – Publicidad en ChatGPT para empresas','Descubre la consultoría y gestión independiente de campañas ChatGPT Ads de RP Digital para empresas.'],
 },
};
export function localizedMetadata(lang:Exclude<Language,'it'>,key:PageKey):Metadata{
 const [title,description]=copy[lang][key];const path=routeMap[key][lang];const fullTitle=key==='home'?`${SITE_NAME} | ${title}`:`${title} | ${SITE_NAME}`;
 const image={url:`/${lang}/opengraph-image`,width:1200,height:630,alt:lang==='en'?'RP Digital — Websites, apps, AI and digital marketing':'RP Digital — Sitios web, apps, IA y marketing digital'};
 return {title:key==='home'?{absolute:fullTitle}:title,description,alternates:{canonical:path,languages:alternatesFor(key)},openGraph:{type:key==='about'?'profile':'website',locale:lang==='en'?'en_GB':'es_ES',alternateLocale:lang==='en'?['it_IT','es_ES']:['it_IT','en_GB'],url:`${SITE_URL}${path}`,siteName:SITE_NAME,title:fullTitle,description,images:[image]},twitter:{card:'summary_large_image',title:fullTitle,description,images:[image]}};
}
export function rootMetadata(lang:Language):Metadata{
 const shared={metadataBase:new URL(SITE_URL),icons:{icon:[{url:'/favicon.ico'},{url:'/icon.png',type:'image/png'}],apple:'/apple-icon.png'},robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large' as const,'max-snippet':-1,'max-video-preview':-1}}};
 if(lang==='it')return {...shared,...homeMetadata,title:{default:'RP Digital | Siti web, app, AI e digital marketing',template:'%s | RP Digital'},openGraph:{...homeMetadata.openGraph,title:'RP Digital | Siti web, app, AI e digital marketing'},twitter:{...homeMetadata.twitter,title:'RP Digital | Siti web, app, AI e digital marketing'}};
 const metadata=localizedMetadata(lang,'home');return {...shared,...metadata,title:{default:copy[lang].home[0]+' | RP Digital',template:'%s | RP Digital'}};
}
