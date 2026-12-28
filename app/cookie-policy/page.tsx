import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = pageMetadata("Cookie Policy", "Informazioni su cookie, memoria locale e servizi esterni di RP Digital.", "/cookie-policy");

export default function CookiePolicy() {
  return (
    <><Header/><main id="main-content" tabIndex={-1} className="legal-page mx-auto max-w-4xl px-6 pb-24 pt-20 text-zinc-300">
      <h1 className="mb-8 text-4xl font-black text-white md:text-5xl">Cookie Policy</h1>
      <p className="mb-8 text-sm">Ultimo aggiornamento: 22 dicembre 2026.</p>
      <div className="space-y-7 leading-7">
        <section><h2 className="text-xl font-bold text-white">Preferenze e strumenti tecnici</h2><p>Il sito memorizza la lingua scelta dall’utente nel browser tramite la memoria locale (localStorage, chiave rp-language). La preferenza resta memorizzata fino alla cancellazione dei dati del sito dal browser. Questa funzione serve a mantenere la lingua selezionata e non è utilizzata per profilazione pubblicitaria.</p></section>
        <section><h2 className="text-xl font-bold text-white">Analisi e pubblicità</h2><p>RP Digital non utilizza Google Analytics o Meta Pixel su questo sito. Eventuali strumenti tecnici del servizio di hosting possono essere necessari per il funzionamento e la sicurezza delle pagine.</p></section>
        <section><h2 className="text-xl font-bold text-white">Contenuti e servizi esterni</h2><p>Le anteprime dei progetti, il portfolio immersivo e il calendario di prenotazione possono aprire contenuti di fornitori esterni, che possono utilizzare cookie o strumenti propri. Anche i link a WhatsApp e ai social network conducono a servizi di terzi. Consulta le rispettive informative prima di utilizzare tali servizi.</p></section>
        <section><h2 className="text-xl font-bold text-white">Gestione delle preferenze</h2><p>Puoi cancellare i dati memorizzati e gestire le impostazioni relative ai cookie e ai contenuti di terze parti dalle impostazioni del browser. Per informazioni sul titolare e sui diritti consulta l’<Link href="/privacy-policy" className="underline">Informativa privacy</Link>.</p></section>
      </div>
    </main><Footer/></>
  );
}
