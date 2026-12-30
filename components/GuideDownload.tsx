"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "@/components/LocaleLink";
import { useLanguage } from "./LanguageProvider";
import ContactTrap from "./ContactTrap";
import "./guide-download.css";

const translations={
 it:{
  label:"GUIDA GRATUITA · RP DIGITAL",title:"Come creare Reel efficaci per la tua attività",description:"Impara a progettare, registrare e montare video brevi che catturano l’attenzione. Bastano uno smartphone, un messaggio chiaro e il metodo giusto.",
  details:"PDF · 11 pagine · In italiano",cta:"Scarica la guida gratuita",topics:["Crea un gancio efficace e un messaggio chiaro","Registra con luce, audio e inquadrature migliori","Usa B-roll, montaggio, sottotitoli e musica","Controlla il Reel prima di pubblicarlo"],
  formTitle:"Ricevi la tua copia gratuita",formIntro:"Compila il modulo per scaricare subito il PDF. Nessun pagamento e nessuna iscrizione automatica a newsletter.",first:"Nome",last:"Cognome",email:"Email",phone:"Telefono (facoltativo)",required:"* Campi obbligatori",phoneHint:"Utile se desideri essere ricontattato.",privacy:"Dichiaro di aver letto l’informativa sul trattamento dei dati personali.",contact:"Desidero essere ricontattato da RP Digital per una consulenza sui Reel (facoltativo).",
  sending:"Preparazione del download…",success:"La guida è pronta!",successText:"Il download dovrebbe partire automaticamente. Se non parte, usa il pulsante qui sotto.",again:"Scarica il PDF",error:"Non è stato possibile preparare la guida. Riprova tra poco: non è necessario inviare più richieste contemporaneamente.",invalid:"Controlla i dati inseriti e riprova.",limited:"Hai effettuato troppe richieste. Attendi qualche minuto prima di riprovare.",alt:"Copertina della guida Come creare Reel efficaci per la tua attività",
 },
 en:{
  label:"FREE GUIDE · RP DIGITAL",title:"How to create effective Reels for your business",description:"Learn how to plan, film and edit short videos that capture attention. All you need is a smartphone, a clear message and the right method.",
  details:"PDF · 11 pages · In Italian",cta:"Download the free guide",topics:["Create an effective hook and a clear message","Film with better lighting, sound and framing","Use B-roll, editing, subtitles and music","Review your Reel before publishing"],
  formTitle:"Get your free copy",formIntro:"Complete the form to download the Italian-language PDF immediately. No payment or automatic newsletter subscription.",first:"First name",last:"Last name",email:"Email",phone:"Phone (optional)",required:"* Required fields",phoneHint:"Useful if you would like us to contact you.",privacy:"I acknowledge that I have read the privacy notice.",contact:"I would like RP Digital to contact me for a consultation about Reels (optional).",
  sending:"Preparing download…",success:"Your guide is ready!",successText:"The download should start automatically. If it does not, use the button below.",again:"Download PDF",error:"The guide could not be prepared. Please try again shortly; there is no need to send simultaneous requests.",invalid:"Please check your details and try again.",limited:"Too many requests. Please wait a few minutes before trying again.",alt:"Cover of the Italian guide to creating effective Reels",
 },
 es:{
  label:"GUÍA GRATUITA · RP DIGITAL",title:"Cómo crear Reels eficaces para tu negocio",description:"Aprende a planificar, grabar y editar vídeos cortos que capten la atención. Solo necesitas un teléfono, un mensaje claro y el método adecuado.",
  details:"PDF · 11 páginas · En italiano",cta:"Descarga la guía gratuita",topics:["Crea un gancho eficaz y un mensaje claro","Graba con mejor luz, sonido y encuadre","Usa B-roll, edición, subtítulos y música","Revisa tu Reel antes de publicarlo"],
  formTitle:"Consigue tu copia gratuita",formIntro:"Completa el formulario para descargar al instante el PDF en italiano. Sin pagos ni suscripción automática a boletines.",first:"Nombre",last:"Apellidos",email:"Email",phone:"Teléfono (opcional)",required:"* Campos obligatorios",phoneHint:"Útil si deseas que contactemos contigo.",privacy:"Confirmo que he leído el aviso de privacidad.",contact:"Deseo que RP Digital me contacte para una consulta sobre Reels (opcional).",
  sending:"Preparando la descarga…",success:"¡Tu guía está lista!",successText:"La descarga debería comenzar automáticamente. Si no es así, usa el botón de abajo.",again:"Descargar PDF",error:"No se ha podido preparar la guía. Inténtalo en unos minutos; no es necesario enviar varias solicitudes a la vez.",invalid:"Revisa los datos e inténtalo de nuevo.",limited:"Demasiadas solicitudes. Espera unos minutos antes de volver a intentarlo.",alt:"Portada de la guía en italiano sobre cómo crear Reels eficaces",
 }
};
const filename="Guida-Reel-RP-Digital.pdf";
function GuideCover({alt,landing=false}:{alt:string;landing?:boolean}){
 return <div className={`guide-book-stage${landing?" guide-book-large":""}`}><div className="guide-book"><Image src="/images/guides/reels-cover.webp" alt={alt} width={720} height={1017} sizes={landing?"(max-width: 760px) 220px, 250px":"(max-width: 760px) 220px, 240px"} loading={landing?"eager":"lazy"}/></div></div>;
}
export function GuidePromo(){
 const {language}=useLanguage();const t=translations[language];
 return <section className="guide-promo-section section" aria-labelledby="guide-promo-title"><div className="shell"><div className="guide-promo">
  <GuideCover alt={t.alt}/><div className="guide-promo-copy"><div className="eyebrow"><span className="line"/>{t.label}</div><h2 id="guide-promo-title">{t.title}</h2><p>{t.description}</p><div className="guide-promo-actions"><Link href="/guida-reel" className="button primary">{t.cta}<span aria-hidden="true">↓</span></Link><small>{t.details}</small></div></div>
 </div></div></section>;
}
export function GuideLanding(){
 const {language}=useLanguage();const t=translations[language];
 const [status,setStatus]=useState<"idle"|"sending"|"invalid"|"limited"|"error"|"success">("idle");
 const [download,setDownload]=useState<string|null>(null);
 const inFlight=useRef(false);
 const resultRef=useRef<HTMLDivElement>(null);
 useEffect(()=>()=>{if(download)URL.revokeObjectURL(download)},[download]);
 useEffect(()=>{if(status==="success")resultRef.current?.focus()},[status]);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(inFlight.current)return;
  inFlight.current=true;setStatus("sending");
  const form=event.currentTarget;const data=new FormData(form);
  try{
   const response=await fetch("/api/guide-download",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
    firstName:data.get("firstName"),lastName:data.get("lastName"),email:data.get("email"),phone:data.get("phone"),
    privacyAcknowledged:data.get("privacy_ack")==="on",requestContact:data.get("request_contact")==="on",trap:data.get("contact_reference"),language
   })});
   if(response.status===429){setStatus("limited");return;}
   if(response.status===400){setStatus("invalid");return;}
   if(!response.ok||!response.headers.get("content-type")?.includes("application/pdf"))throw new Error("Download failed");
   const url=URL.createObjectURL(await response.blob());
   setDownload(url);form.reset();setStatus("success");
   const link=document.createElement("a");link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();
  }catch{setStatus("error")}finally{inFlight.current=false}
 }
 return <section className="guide-landing inner-page section" aria-labelledby="guide-title"><div className="shell guide-landing-grid">
  <div className="guide-intro"><div className="eyebrow"><span className="line"/>{t.label}</div><h1 id="guide-title">{t.title}</h1><p className="guide-intro-description">{t.description}</p>
   <div className="guide-preview"><GuideCover alt={t.alt} landing/><div><p className="guide-meta">{t.details}</p><ul className="guide-topics">{t.topics.map(topic=><li key={topic}><span aria-hidden="true">✓</span>{topic}</li>)}</ul></div></div>
  </div>
  <div className="guide-form-panel" id="scarica">
  {status==="success"&&download?<div role="status" tabIndex={-1} ref={resultRef} className="guide-success"><span className="guide-success-mark" aria-hidden="true">✓</span><h2>{t.success}</h2><p>{t.successText}</p><a className="button primary" href={download} download={filename}>{t.again} ↓</a></div>:<>
   <h2>{t.formTitle}</h2><p>{t.formIntro}</p>
   <form onSubmit={submit} className="preview-form guide-form" aria-label={t.formTitle} aria-busy={status==="sending"}>
    <ContactTrap/>
    <label htmlFor="guide-first"><span>{t.first} *</span><input id="guide-first" name="firstName" required autoComplete="given-name" maxLength={80}/></label>
    <label htmlFor="guide-last"><span>{t.last} *</span><input id="guide-last" name="lastName" required autoComplete="family-name" maxLength={80}/></label>
    <label className="wide" htmlFor="guide-email"><span>{t.email} *</span><input id="guide-email" name="email" required type="email" autoComplete="email" maxLength={180}/></label>
    <label className="wide" htmlFor="guide-phone"><span>{t.phone}</span><input id="guide-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} aria-describedby="guide-phone-hint"/><small id="guide-phone-hint">{t.phoneHint}</small></label>
    <label className="check-label wide"><input name="privacy_ack" type="checkbox" required/><span>{t.privacy} * <a href="/privacy-policy" hrefLang="it" target="_blank" rel="noopener noreferrer">Privacy Policy{language!=="it"?" (IT)":""}</a></span></label>
    <label className="check-label wide"><input name="request_contact" type="checkbox"/><span>{t.contact}</span></label>
    <p className="wide guide-required">{t.required}</p>
    {(status==="invalid"||status==="limited"||status==="error")&&<div role="alert" className="guide-alert wide">{t[status]}</div>}
    <button className="button primary wide" disabled={status==="sending"} type="submit">{status==="sending"?t.sending:t.cta}<span aria-hidden="true">↓</span></button>
   </form>
  </>}
  </div>
 </div></section>;
}
