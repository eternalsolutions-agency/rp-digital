"use client";

import { FormEvent, useRef, useState } from "react";
import { Phone, Globe, Mail, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import ContactTrap from "./ContactTrap";
import { useLanguage } from "./LanguageProvider";

const copy = {
  it: {
    label: "Contatti",
    title: "Parliamo del tuo prossimo progetto.",
    intro: "Hai un'idea da sviluppare, vuoi migliorare la tua presenza online oppure desideri una consulenza? Contattami senza impegno.",
    phone: "Telefono",
    operation: "Operatività",
    remote: "Lavoro da remoto in tutta Italia",
    request: "Invia una richiesta",
    requestText: "Raccontami brevemente cosa vuoi realizzare. Ti ricontatterò al più presto.",
    name: "Nome e Cognome",
    email: "Email",
    telephone: "Telefono",
    company: "Azienda (facoltativo)",
    service: "Servizio di interesse",
    choose: "Seleziona un servizio",
    message: "Messaggio",
    privacy: "Dichiaro di aver letto l’informativa sul trattamento dei dati personali.",
    submit: "Invia richiesta",
    sending: "Invio in corso...",
    success: "Richiesta inviata! Ti ricontatterò al più presto.",
    error: "Non è stato possibile inviare la richiesta. Riprova tra poco oppure contattami su WhatsApp.",
    services: ["Sito Web", "E-commerce", "App", "Social Media", "SEO", "Google / Meta Ads", "Automazioni & AI", "Parlaci del tuo progetto", "Altro"],
  },
  en: {
    label: "Contact",
    title: "Let's talk about your next project.",
    intro: "Do you have an idea to develop, want to improve your online presence or need a consultation? Get in touch with no obligation.",
    phone: "Phone",
    operation: "Availability",
    remote: "I work remotely with clients in Italy and abroad",
    request: "Send a request",
    requestText: "Tell me briefly what you would like to create. I will get back to you as soon as possible.",
    name: "Full name",
    email: "Email",
    telephone: "Phone",
    company: "Company (optional)",
    service: "Service of interest",
    choose: "Select a service",
    message: "Message",
    privacy: "I acknowledge that I have read the privacy notice.",
    submit: "Send request",
    sending: "Sending...",
    success: "Request sent! I will get back to you as soon as possible.",
    error: "The request could not be sent. Please try again shortly or contact me on WhatsApp.",
    services: ["Website", "E-commerce", "App", "Social Media", "SEO", "Google / Meta Ads", "Automation & AI", "Tell us about your project", "Other"],
  },
  es: {
    label: "Contacto",
    title: "Hablemos de tu próximo proyecto.",
    intro: "¿Tienes una idea que desarrollar, quieres mejorar tu presencia online o necesitas una consultoría? Contáctame sin compromiso.",
    phone: "Teléfono",
    operation: "Disponibilidad",
    remote: "Trabajo de forma remota con clientes en Italia y en el extranjero",
    request: "Envía una solicitud",
    requestText: "Cuéntame brevemente qué quieres realizar. Me pondré en contacto contigo lo antes posible.",
    name: "Nombre y apellidos",
    email: "Email",
    telephone: "Teléfono",
    company: "Empresa (opcional)",
    service: "Servicio de interés",
    choose: "Selecciona un servicio",
    message: "Mensaje",
    privacy: "Confirmo que he leído el aviso de privacidad.",
    submit: "Enviar solicitud",
    sending: "Enviando...",
    success: "¡Solicitud enviada! Me pondré en contacto contigo lo antes posible.",
    error: "No se ha podido enviar la solicitud. Inténtalo de nuevo en unos minutos o contáctame por WhatsApp.",
    services: ["Sitio web", "E-commerce", "App", "Redes sociales", "SEO", "Google / Meta Ads", "Automatización e IA", "Cuéntanos tu proyecto", "Otro"],
  },
};

export default function Contact() {
  const { language } = useLanguage();
  const t = copy[language];
  const formRef = useRef<HTMLDivElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error" | "limited">("idle");

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus("idle");
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          company: data.get("company"),
          service: data.get("service"),
          message: data.get("message"),
          source: "Modulo contatti - rpdigital.it",
          trap: data.get("contact_reference"),
          privacyAcknowledged: data.get("privacy_ack") === "on",
        }),
      });

      if (response.status === 429) { setStatus("limited"); return; }
      if (!response.ok) throw new Error("Send failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  }

  return <section id="contatti" className="inner-page section"><div className="shell"><div className="page-heading reveal"><div className="eyebrow"><span className="line"/>{t.label}</div><h1>{t.title}</h1><p>{t.intro}</p></div>
  <div className="contact-grid"><article className="studio-tile reveal"><span className="tile-icon"><Phone size={27} aria-hidden="true"/></span><h2>{t.phone}</h2><a href="tel:+393775994493">377 599 4493</a></article><article className="studio-tile reveal"><span className="tile-icon"><Mail size={27} aria-hidden="true"/></span><h2>{t.email}</h2><a href="mailto:info@rpdigital.it">info@rpdigital.it</a></article><article className="studio-tile reveal"><span className="tile-icon"><Globe size={27} aria-hidden="true"/></span><h2>{t.operation}</h2><p>{t.remote}</p></article></div>
  <div className="contact-quick"><a href="https://wa.me/393775994493" className="button outline" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true"/> WhatsApp</a><button type="button" className="button primary" onClick={scrollToForm}><Send size={18} aria-hidden="true"/> {t.request}</button></div>
  <div id="richiesta" ref={formRef} className="form-panel reveal"><h2>{t.request}</h2><p>{t.requestText}</p>
  <form onSubmit={submitForm} className="preview-form" aria-label={t.request}>
    <ContactTrap/>
    <label htmlFor="rp-name"><span>{t.name}</span><input id="rp-name" name="name" autoComplete="name" placeholder={t.name} required maxLength={120}/></label>
    <label htmlFor="rp-email"><span>{t.email}</span><input id="rp-email" name="email" autoComplete="email" type="email" placeholder={t.email} required maxLength={180}/></label>
    <label htmlFor="rp-phone"><span>{t.telephone}</span><input id="rp-phone" name="phone" autoComplete="tel" type="tel" placeholder={t.telephone} required maxLength={80}/></label>
    <label htmlFor="rp-company"><span>{t.company}</span><input id="rp-company" name="company" autoComplete="organization" placeholder={t.company} maxLength={160}/></label>
    <label htmlFor="rp-service" className="wide"><span>{t.service}</span><select id="rp-service" name="service" required defaultValue=""><option value="" disabled>{t.choose}</option>{t.services.map(service=><option key={service} value={service}>{service}</option>)}</select></label>
    <label htmlFor="rp-message" className="wide"><span>{t.message}</span><textarea rows={5} id="rp-message" name="message" placeholder={t.message} required maxLength={4000}/></label>
    <label className="check-label wide"><input type="checkbox" name="privacy_ack" required/><span>{t.privacy} <a href="/privacy-policy" hrefLang="it" target="_blank" rel="noopener noreferrer">Privacy Policy{language!=="it"?" (IT)":""}</a></span></label>
    {status==="success"&&<div role="status" className="wide rounded-lg bg-green-500/10 p-4 text-sm text-green-300"><CheckCircle2 size={18}/>{t.success}</div>}
    {status==="limited"&&<div role="alert" className="wide rounded-lg bg-red-500/10 p-4 text-sm text-red-300">{language==="it"?"Troppe richieste ravvicinate. Attendi qualche minuto oppure contattami su WhatsApp.":language==="en"?"Too many requests. Please wait a few minutes or contact me on WhatsApp.":"Demasiadas solicitudes. Espera unos minutos o contáctame por WhatsApp."}</div>}
    {status==="error"&&<div role="alert" className="wide rounded-lg bg-red-500/10 p-4 text-sm text-red-300">{t.error}</div>}
    <button disabled={sending} className="button primary wide" type="submit"><Send size={18} aria-hidden="true"/> {sending?t.sending:t.submit}</button>
  </form></div></div></section>;
}
